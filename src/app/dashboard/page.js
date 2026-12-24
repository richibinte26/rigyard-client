"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session) return router.replace("/login?redirect=/dashboard");
    const role = session.user.role;
    router.replace(role === "owner" || role === "admin" ? "/dashboard/analytics" : "/dashboard/rentals");
  }, [session, isPending, router]);

  return <p role="status">Opening your dashboard...</p>;
}