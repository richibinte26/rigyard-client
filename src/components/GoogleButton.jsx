"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";

export default function GoogleButton() {
  async function handleClick() {
    sessionStorage.setItem("googleLogin", "1");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: (() => {
  const target = new URLSearchParams(window.location.search).get("redirect") || "/";
  // Only allow addresses on this site
  const url = new URL(target, window.location.origin);
  return url.origin === window.location.origin ? url.pathname + url.search : "/";
    })(),
      errorCallbackURL: "/login",
    });
    if (error) toast.error(error.message || "Google login failed");
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full gap-2"
      onClick={handleClick}
    >
      <FcGoogle className="size-5" />
      Continue with Google
    </Button>
  );
}
