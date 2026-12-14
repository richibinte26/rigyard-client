"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const menus = {
  customer: [["my-rentals", "My Rentals"], ["favorites", "Favorites"]],
  owner: [["add-equipment", "Add Equipment"], ["my-equipment", "My Equipment"], ["equipment-rentals", "My Equipment Rental"]],
  admin: [["users", "All Users"], ["equipment", "All Equipment"], ["rentals", "All Rentals"]],
};

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  const role = session?.user.role || "customer";
  const links = [...(menus[role] || []), ["profile", "Profile"]].map(
    ([slug, label]) => ({ href: `/dashboard/${slug}`, label })
  );
  const allowed = pathname === "/dashboard" || links.some((l) => pathname.startsWith(l.href));

  useEffect(() => {
    // Wait for the session check, so a reload doesn't send users to Login
    if (isPending) return;
    if (!session) router.replace("/login");
    else if (!allowed) router.replace("/dashboard/profile");
  }, [isPending, session, allowed, router]);

  if (isPending || !session || !allowed) {
    return <p className="p-10 text-center">Loading...</p>;
  }

  return (
    <div className="flex min-h-[70vh] w-full flex-col md:flex-row">
      <aside className="flex gap-2 overflow-x-auto border-b bg-card p-3 md:w-60 md:flex-col md:border-b-0 md:border-r">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap rounded-md px-3 py-2 font-medium ${pathname === link.href ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
          >
            {link.label}
          </Link>
        ))}
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}