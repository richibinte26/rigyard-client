"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "@/components/GoogleButton"; 

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const { name, email, image, password } = Object.fromEntries(new FormData(event.currentTarget));

    if (password.length < 6 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
      return toast.error("Use at least 6 characters with uppercase and lowercase letters");
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({ name, email, image, password });
    setLoading(false);

    if (error) return toast.error(error.message || "Registration failed");
    toast.success("Account created");
    router.push("/");
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <FormField label="Name" name="name" />
        <FormField label="Email" name="email" type="email" />
        <FormField label="Photo link" name="image" type="url" placeholder="https://..." />
        <FormField label="Password" name="password" type="password" />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </Button>
                <GoogleButton />
        <p className="text-center text-sm">
          Already have an account? <Link href="/login" className="font-semibold underline">Login</Link>
        </p>
      </form>
    </section>
  );
}