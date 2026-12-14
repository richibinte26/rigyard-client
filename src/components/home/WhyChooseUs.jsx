import { BadgeCheck, CalendarRange, CreditCard, Wallet } from "lucide-react";
import Reveal from "@/components/Reveal";

const BENEFITS = [
  [Wallet, "Affordable prices", "Pay for the days you need instead of buying equipment."],
  [BadgeCheck, "Reviewed listings", "An admin approves every item before it appears."],
  [CalendarRange, "Flexible periods", "Rent by the day, week or month."],
  [CreditCard, "Secure payments", "Card payments are handled by Stripe."],
];

export default function WhyChooseUs() {
  return (
    <section className="bg-stone-900 text-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">Why choose us</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(([Icon, title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Icon className="mb-3 size-8 text-amber-400" aria-hidden="true" />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-stone-300">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}