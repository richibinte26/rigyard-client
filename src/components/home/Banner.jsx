import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function Banner() {
  return (
    <section className="relative bg-stone-900">
      {/* Put your photo at public/banner.jpeg */}
      <div className="absolute inset-0 bg-[url('/banner.jpeg')] bg-cover bg-center opacity-40" />
      <Reveal className="relative mx-auto max-w-6xl px-4 py-24 md:py-36">
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-stone-50 md:text-6xl">
          Rent the gear. Get the job done.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-200">
          Book construction, farming, event and camera equipment from local owners, by the day, week or month.
        </p>
        <Link href="/equipment" className="mt-8 inline-block rounded-md bg-amber-400 px-6 py-3 font-semibold text-stone-900 hover:bg-amber-300">
          Browse equipment
        </Link>
      </Reveal>
      <div className="relative h-3 bg-[repeating-linear-gradient(135deg,#fbbf24_0_16px,#1c1917_16px_32px)]" />
    </section>
  );
}