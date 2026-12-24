import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { jwt } from "better-auth/plugins";
import { attachDatabasePool } from "@vercel/functions";

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}

const globalForMongo = globalThis;

const client =
  globalForMongo.mongoClient ??
  new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 5,
    maxIdleTimeMS: 10000,
  });

// Closes idle connections before Vercel pauses the function
attachDatabasePool(client);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
}

const db = client.db(process.env.DB_NAME || "rigyard");
export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  plugins: [jwt()],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  user: {
    additionalFields: {
      // Sign-up may choose customer or owner. The hooks below block admin
      role: { type: "string", defaultValue: "customer", input: true },
      status: { type: "string", defaultValue: "active", input: false },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
    },
  },

  databaseHooks: {
    user: {
      create: {
        // Whatever the sign-up method, a new account can never be an admin
        before: async (user) => ({
          data: { ...user, role: user.role === "owner" ? "owner" : "customer" },
        }),
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // Profile updates must never change role or status
      if (ctx.path === "/update-user") {
        if (ctx.body && ("role" in ctx.body || "status" in ctx.body)) {
          throw new APIError("FORBIDDEN", {
            message: "You cannot change this field",
          });
        }
        return;
      }
      if (ctx.path !== "/sign-up/email") return;

      const password = ctx.body?.password || "";
      if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        throw new APIError("BAD_REQUEST", {
          message: "Password needs an uppercase and a lowercase letter",
        });
      }
      const role = ctx.body?.role;
      if (role !== undefined && !["customer", "owner"].includes(role)) {
        throw new APIError("BAD_REQUEST", {
          message: "Choose Customer or Owner",
        });
      }
    }),
  },
});
