"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const [role, setRole] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const token = await getToken();
        if (!token) return window.location.assign("/login");
        const data = await apiFetch("/api/users/me", token);
        setRole((data.user ?? data).role);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, []);

  if (error) return <p className="p-8" role="alert">{error}</p>;
  if (!role) return <p className="p-8">Loading dashboard...</p>;

  const links = [
    ...(role === "owner" || role === "admin" ? [["Analytics", "/dashboard/analytics"]] : []),
    ...(role === "customer" ? [["My Rentals", "/dashboard/rentals"], ["Favorites", "/dashboard/favorites"]] : []),
    ...(role === "owner" ? [["Add Equipment", "/dashboard/add-equipment"], ["My Equipment", "/dashboard/my-equipment"], ["My Equipment Rental", "/dashboard/equipment-rentals"]] : []),
    ...(role === "admin" ? [["All Users", "/dashboard/users"], ["All Equipment", "/dashboard/all-equipment"], ["All Rentals", "/dashboard/all-rentals"]] : []),
    ["Profile", "/dashboard/profile"],
  ];

  return (
    <div className="flex min-h-[70vh] w-full flex-col md:flex-row">
      <nav aria-label="Dashboard" className="flex gap-2 overflow-x-auto bg-stone-900 p-4 md:w-56 md:flex-col">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className={`whitespace-nowrap rounded-md px-4 py-2 font-semibold ${pathname === href ? "bg-amber-400 text-stone-900" : "text-stone-100 hover:bg-stone-800"}`}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}