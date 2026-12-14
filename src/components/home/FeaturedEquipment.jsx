import EquipmentCard from "@/components/EquipmentCard";
import Reveal from "@/components/Reveal";

async function getFeatured() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/equipment?limit=6`, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default async function FeaturedEquipment() {
  const items = await getFeatured();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">Featured equipment</h2>
      {!items && <p>Equipment could not be loaded. Refresh the page to try again.</p>}
      {items?.length === 0 && <p>No equipment is listed yet.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((item, index) => (
          <Reveal key={item._id} delay={(index % 3) * 0.1} className="h-full">
            <EquipmentCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}