import Reveal from "@/components/Reveal";

const STEPS = [
  ["Find equipment", "Browse by category or search by name and location."],
  ["Choose your dates", "Pick the rental period and the quantity you need."],
  ["Pay and collect", "Pay online, then receive the equipment at your address."],
];

export default function HowItWorks() {
  return (
    <section className="bg-amber-50 text-stone-900">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">How it works</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map(([title, text], index) => (
            <li key={title}>
              <Reveal delay={index * 0.1}>
                <span className="flex size-10 items-center justify-center rounded-full bg-amber-400 font-bold">{index + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone-700">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}