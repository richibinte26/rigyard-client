import Reveal from "@/components/Reveal";

const REVIEWS = [
  { name: "Rafiq Hasan", rating: 5, comment: "The mini excavator arrived on time and saved us days of manual digging." },
  { name: "Nusrat Jahan", rating: 5, comment: "Renting the camera kit for one weekend cost far less than buying it." },
  { name: "Tanvir Ahmed", rating: 4, comment: "Booking was simple and the projector worked well at our seminar." },
  { name: "Sharmin Akter", rating: 5, comment: "The party tent was clean and the owner explained the setup clearly." },
];

export default function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">Customer reviews</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REVIEWS.map(({ name, rating, comment }, index) => (
          <Reveal key={name} delay={index * 0.08} className="h-full">
            <figure className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 text-stone-900">
              <p className="text-xl text-amber-500" role="img" aria-label={`${rating} out of 5 stars`}>
                {"★".repeat(rating)}
                <span className="text-stone-300">{"★".repeat(5 - rating)}</span>
              </p>
              <blockquote className="mt-3 flex-1 leading-relaxed">{comment}</blockquote>
              <figcaption className="mt-4 font-bold">{name}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}