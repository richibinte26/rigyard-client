import EquipmentCard from "@/components/EquipmentCard";
import Filters from "@/components/equipment/Filters";

export const metadata = { title: "All Equipment | RigYard" };

async function getEquipment(query) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/equipment?${query}`, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default async function EquipmentPage({ searchParams }) {
  const params = await searchParams;
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => typeof value === "string" && value)
  ).toString();
  const items = await getEquipment(query);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">All equipment</h1>

      {/* The key resets the fields when the URL changes */}
      <Filters key={query} values={params} />

      {!items && <p>Equipment could not be loaded. Refresh the page to try again.</p>}
      {items?.length === 0 && <p>No equipment matches. Change or clear the filters.</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((item) => (
          <EquipmentCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}