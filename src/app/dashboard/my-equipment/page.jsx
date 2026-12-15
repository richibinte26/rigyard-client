"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function MyEquipmentPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getToken().then((t) => apiFetch("/api/equipment/mine", t)).then(setItems).catch((e) => setError(e.message));
  }, []);

  async function remove(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    try {
      await apiFetch(`/api/equipment/${item._id}`, await getToken(), { method: "DELETE" });
      setItems((list) => list.filter((i) => i._id !== item._id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">My Equipment</h1>
      {error && <p className="mb-4" role="alert">{error}</p>}
      {!items && !error && <p>Loading equipment...</p>}
      {items?.length === 0 && <p>You have no equipment yet. Add your first item.</p>}
      {items?.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead>
              <tr className="border-b">{["Equipment", "Category", "Price", "Quantity", "Status", "Actions"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.category}</td>
                  <td className="p-3">${item.rentalPrice} ({item.rentalType})</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3 capitalize">{item.status}</td>
                  <td className="space-x-4 p-3 font-semibold underline">
                    <Link href={`/dashboard/my-equipment/${item._id}`}>Update</Link>
                    <Link href={`/equipment/${item._id}`}>View details</Link>
                    <button onClick={() => remove(item)} className="text-red-600 underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}