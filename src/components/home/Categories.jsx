import Link from "next/link";
import { Camera, HardHat, PartyPopper, Plug, Tractor, Truck } from "lucide-react";
import Reveal from "@/components/Reveal";

const CATEGORIES = [
  ["Construction Equipment", HardHat],
  ["Photography Equipment", Camera],
  ["Vehicles & Transportation", Truck],
  ["Agriculture Equipment", Tractor],
  ["Electronics", Plug],
  ["Event Equipment", PartyPopper],
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">Popular categories</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map(([name, Icon], index) => (
          <Reveal key={name} delay={index * 0.06} className="h-full">
            <Link
              href={`/equipment?category=${encodeURIComponent(name)}`}
              className="flex h-full items-center gap-4 rounded-lg bg-stone-900 p-5 font-semibold text-stone-50 hover:bg-stone-800"
            >
              <Icon className="size-7 shrink-0 text-amber-400" aria-hidden="true" />
              {name}
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}