"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function DashboardHome() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    async function open() {
      const token = await getToken();
      if (!token) return router.replace("/login?redirect=/dashboard");
      const data = await apiFetch("/api/users/me", token);
      const { role } = data.user ?? data;
      router.replace(role === "customer" ? "/dashboard/rentals" : "/dashboard/analytics");
    }
    open().catch((e) => setError(e.message));
  }, [router]);

  return <p role="status">{error || "Opening your dashboard..."}</p>;
}