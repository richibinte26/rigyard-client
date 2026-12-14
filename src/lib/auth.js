import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { jwt } from "better-auth/plugins";

const client = globalThis.mongoClient ?? new MongoClient(process.env.MONGODB_URI);
globalThis.mongoClient = client;
const db = client.db(process.env.DB_NAME || "rigyard");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
    plugins: [jwt()],
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
    socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  user: {
    additionalFields: {
      // input: false stops users from choosing their own role
      role: { type: "string", defaultValue: "customer", input: false },
      status: { type: "string", defaultValue: "active", input: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const password = ctx.body?.password || "";
      if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        throw new APIError("BAD_REQUEST", {
          message: "Password needs an uppercase and a lowercase letter",
        });
      }
    }),
  },
});