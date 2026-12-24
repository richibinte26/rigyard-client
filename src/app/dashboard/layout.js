"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Avatar from "@/components/Avatar";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session)
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [isPending, session, pathname, router]);

  if (isPending || !session) return <p className="p-8">Loading dashboard...</p>;

  const role = session.user.role ?? "customer";
  const links = [
    ["Analytics", "/dashboard/analytics"],
    ...(role === "customer"
      ? [
          ["My Rentals", "/dashboard/rentals"],
          ["Favorites", "/dashboard/favorites"],
        ]
      : []),
    ...(role === "owner"
      ? [
          ["Add Equipment", "/dashboard/add-equipment"],
          ["My Equipment", "/dashboard/my-equipment"],
          ["My Equipment Rental", "/dashboard/equipment-rentals"],
        ]
      : []),
    ...(role === "admin"
      ? [
          ["All Users", "/dashboard/users"],
          ["All Equipment", "/dashboard/all-equipment"],
          ["All Rentals", "/dashboard/all-rentals"],
        ]
      : []),
    ["Profile", "/dashboard/profile"],
  ];

  return (
    <div className="flex min-h-[70vh] w-full flex-col md:flex-row">
      <nav
        aria-label="Dashboard"
        className="flex gap-2 overflow-x-auto bg-stone-900 p-4 md:w-56 md:flex-col"
      >
        <div className="hidden items-center gap-3 border-b border-stone-700 pb-4 text-stone-100 md:flex">
          <Avatar user={session.user} className="size-10" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{session.user.name}</p>
            <p className="text-sm capitalize text-stone-300">{role}</p>
          </div>
        </div>

        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-md px-4 py-2 font-semibold ${pathname === href ? "bg-amber-400 text-stone-900" : "text-stone-100 hover:bg-stone-800"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}
