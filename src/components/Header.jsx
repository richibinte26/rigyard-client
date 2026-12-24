"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "../components/Logo";
import { buttonVariants } from "../components/ui/button";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Avatar from "./Avatar";

const links = [
  { href: "/", label: "Home" },
  { href: "/equipment", label: "All Equipment" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const { data: session, isPending } = authClient.useSession();
  useEffect(() => {
    if (session && sessionStorage.getItem("googleLogin")) {
      sessionStorage.removeItem("googleLogin");
      toast.success("Logged in with Google");
    }
  }, [session]);

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed");
    close();
    toast.success("Logged out");
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />

        <button
          type="button"
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b bg-background p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className={`font-medium ${pathname === link.href ? "underline decoration-primary decoration-2 underline-offset-8" : "text-muted-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          {!isPending &&
            (session ? (
              <>
                <Link
                  href="/dashboard/profile"
                  onClick={close}
                  aria-label="Your profile"
                >
                  <Avatar user={session.user} className="size-8" />
                </Link>
                
                <Link href="/dashboard" onClick={close} className="font-medium">
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={close}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={close}
                  className={buttonVariants()}
                >
                  Register
                </Link>
              </>
            ))}
        </nav>
      </div>
    </header>
  );
}
