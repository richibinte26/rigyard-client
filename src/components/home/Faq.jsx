const FAQS = [
  ["How is the rental price calculated?", "It depends on the rental type, duration and quantity. Weekly and monthly rentals are charged in full 7 or 30 day periods."],
  ["Do I need an account to rent?", "Yes. You can browse without one, but you need to log in to see details and book."],
  ["How do I list my own equipment?", "Create an account, then ask an admin to change your role to Owner."],
  ["What if I return equipment damaged?", "The owner's rental terms apply, and repair costs may be charged to you."],
];

export default function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">Common questions</h2>
      <div className="space-y-3">
        {FAQS.map(([question, answer]) => (
          <details key={question} className="rounded-lg border border-stone-200 bg-white p-4 text-stone-900">
            <summary className="cursor-pointer font-semibold">{question}</summary>
            <p className="mt-3 leading-relaxed text-stone-700">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}