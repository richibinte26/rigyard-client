"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import EquipmentForm from "@/components/dashboard/EquipmentForm";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function UpdateEquipmentPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getToken().then((t) => apiFetch(`/api/equipment/${id}`, t)).then(setItem).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!item) return <p>Loading equipment...</p>;

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Update Equipment</h1>
      <EquipmentForm item={item} />
    </>
  );
}