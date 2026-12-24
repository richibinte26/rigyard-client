"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Avatar from "./Avatar";

export default function UserMenu({ user, onNavigate, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const pick = () => {
    setOpen(false);
    onNavigate?.();
  };
  const logout = () => {
    setOpen(false);
    onLogout();
  };
  const item = "block px-4 py-2 font-medium hover:bg-muted";

  return (
    <div ref={ref} className="relative self-start md:self-auto">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded-full"
      >
        <Avatar user={user} className="size-9" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-md border bg-background shadow-lg md:left-auto md:right-0"
        >
          <div className="border-b px-4 py-3">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
          <Link
            href="/dashboard"
            role="menuitem"
            onClick={pick}
            className={item}
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/profile"
            role="menuitem"
            onClick={pick}
            className={item}
          >
            Update profile
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={logout}
            className={`${item} w-full border-t text-left`}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
