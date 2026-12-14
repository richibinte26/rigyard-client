"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch, getToken } from "@/lib/apiFetch";
import FavoriteButton from "@/components/equipment/FavoriteButton";
import BookingModal from "@/components/equipment/BookingModal";

const PERIOD = { daily: "day", weekly: "week", monthly: "month" };

export default function EquipmentDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const token = await getToken();
        if (!token) {
          router.replace(`/login?redirect=/equipment/${id}`);
          return;
        }
        setItem(await apiFetch(`/api/equipment/${id}`, token));
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, [id, router]);

  if (error) return <p className="mx-auto max-w-6xl px-4 py-24" role="alert">{error}</p>;
  if (!item) return <p className="mx-auto max-w-6xl px-4 py-24">Loading equipment...</p>;

  const details = [
    ["Category", item.category],
    ["Rental type", item.rentalType],
    ["Location", item.location],
    ["Available quantity", item.quantity],
    ["Brand", item.brand],
    ["Model", item.model],
    ["Condition", item.condition],
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 lg:grid-cols-2">
        <img src={item.image} alt={item.name} className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
          <p className="mt-3 text-2xl font-bold">
            ${item.rentalPrice} <span className="text-base font-normal">per {PERIOD[item.rentalType]}</span>
          </p>
          <p className="mt-4 leading-relaxed">{item.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm opacity-70">{label}</dt>
                <dd className="font-semibold capitalize">{value}</dd>
              </div>
            ))}
          </dl>
          <FavoriteButton equipmentId={item._id} />
          
          <BookingModal item={item} />
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-xl font-bold">Owner information</h2>
          <p>{item.owner?.name}</p>
          <p>{item.owner?.email}</p>
        </div>
        <div>
          <h2 className="mb-3 text-xl font-bold">Rental terms and conditions</h2>
          <p className="leading-relaxed">{item.terms}</p>
        </div>
      </div>
    </section>
  );
}