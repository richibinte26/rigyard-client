import Link from "next/link";
import { Truck } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="rounded-md bg-primary p-1.5 text-primary-foreground">
        <Truck className="size-5" />
      </span>
      <span className="font-heading text-2xl font-bold">RigYard</span>
    </Link>
  );
}