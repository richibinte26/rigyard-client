"use client";

import { useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function FavoriteButton({ equipmentId }) {
  const [isFavorite, setIsFavorite] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const path = `/api/favorites/${equipmentId}`;

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch(path, await getToken());
        setIsFavorite(data.isFavorite);
      } catch {
        // Owners and admins are refused, so the button stays hidden
      }
    }
    load();
  }, [path]);

  async function toggle() {
    setBusy(true);
    setError("");
    try {
      const data = await apiFetch(path, await getToken(), { method: isFavorite ? "DELETE" : "POST" });
      setIsFavorite(data.isFavorite);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  if (isFavorite === null) return null;

  return (
    <div className="mt-6">
      <button onClick={toggle} disabled={busy} className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-stone-900 hover:bg-amber-300 disabled:opacity-60">
        {isFavorite ? "Remove from favorites" : "Add to favorites"}
      </button>
      {error && <p className="mt-2 text-red-600" role="alert">{error}</p>}
    </div>
  );
}