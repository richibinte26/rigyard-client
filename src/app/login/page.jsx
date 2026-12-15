"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "@/components/GoogleButton";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));

    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) return toast.error(error.message || "Login failed");
    toast.success("Logged in");
    const target = new URLSearchParams(window.location.search).get("redirect") || "/";
    const url = new URL(target, window.location.origin);
    router.push(url.origin === window.location.origin ? url.pathname + url.search : "/");
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6">
        <h1 className="text-3xl font-bold">Login to RigYard</h1>
        <FormField label="Email" name="email" type="email" />
        <FormField label="Password" name="password" type="password" />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
                <GoogleButton />
        <p className="text-center text-sm">
          New here? <Link href="/register" className="font-semibold underline">Register</Link>
        </p>
      </form>
    </section>
  );
}