import Link from "next/link";
import Logo from "../components/Logo";

export default function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="hazard-stripe" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm opacity-80">
            Rent the equipment you need, for as long as you need it.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">Explore</h3>
          <Link href="/">Home</Link>
          <Link href="/equipment">All Equipment</Link>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Follow us</h3>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="RigYard on X" className="inline-block">
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
      <p className="border-t border-white/15 py-4 text-center text-sm opacity-70">
            © {new Date().getFullYear()} RigYard. All rights reserved.
      </p>
    </footer>
  );
}