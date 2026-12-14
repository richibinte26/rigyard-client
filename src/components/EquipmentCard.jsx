import Link from "next/link";

const PERIOD = { daily: "day", weekly: "week", monthly: "month" };

export default function EquipmentCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white text-stone-900">
      <img src={item.image} alt={item.name} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold">{item.name}</h3>
        <p className="text-sm text-stone-600">{item.category}</p>
        <p className="mt-3 text-xl font-bold">
          ${item.rentalPrice}
          <span className="text-sm font-normal text-stone-600"> per {PERIOD[item.rentalType]}</span>
        </p>
        <p className="text-sm text-stone-600">{item.location}</p>
        <p className={`mb-4 text-sm font-medium ${item.quantity > 0 ? "text-green-700" : "text-red-700"}`}>
          {item.quantity > 0 ? "Available" : "Unavailable"}
        </p>
        <Link href={`/equipment/${item._id}`} className="mt-auto rounded-md bg-amber-400 px-4 py-2 text-center font-semibold hover:bg-amber-300">
          View details
        </Link>
      </div>
    </article>
  );
}