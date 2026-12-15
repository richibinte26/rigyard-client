"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getToken()
      .then((token) => apiFetch("/api/favorites", token))
      .then(setFavorites)
      .catch((err) => setError(err.message));
  }, []);

  async function remove(id) {
    setError("");
    try {
      await apiFetch(`/api/favorites/${id}`, await getToken(), { method: "DELETE" });
      setFavorites((list) => list.filter((f) => f.equipmentId !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Favorites</h1>
      {error && <p className="mb-4" role="alert">{error}</p>}
      {!favorites && !error && <p>Loading favorites...</p>}
      {favorites?.length === 0 && <p>No favorites yet. Add one from an equipment page.</p>}
      {favorites?.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead>
              <tr className="border-b">
                {["Equipment", "Category", "Price", "Actions"].map((h) => <th key={h} className="p-3">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {favorites.map(({ equipmentId, equipment }) => (
                <tr key={equipmentId} className="border-b">
                  <td className="p-3">{equipment.name}</td>
                  <td className="p-3">{equipment.category}</td>
                  <td className="p-3">${equipment.rentalPrice} ({equipment.rentalType})</td>
                  <td className="space-x-4 p-3">
                    <Link href={`/equipment/${equipmentId}`} className="font-semibold underline">View details</Link>
                    <button onClick={() => remove(equipmentId)} className="font-semibold text-red-600 underline">Remove</button>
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