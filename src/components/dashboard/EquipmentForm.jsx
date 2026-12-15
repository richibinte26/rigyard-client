"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, getToken } from "@/lib/apiFetch";

const SELECTS = [
  ["category", "Category", ["Construction Equipment", "Photography Equipment", "Vehicles & Transportation", "Agriculture Equipment", "Electronics", "Event Equipment"]],
  ["rentalType", "Rental type", ["daily", "weekly", "monthly"]],
  ["condition", "Condition", ["new", "like new", "good", "fair"]],
];
const INPUTS = [["name", "Equipment name"], ["location", "Location"], ["rentalPrice", "Rental price (USD)", "number"], ["quantity", "Available quantity", "number"], ["brand", "Brand"], ["model", "Model"]];
const field = "mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-normal text-stone-900";

async function uploadImage(file) {
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body });
  const data = await res.json();
  if (!data.success) throw new Error("Image upload failed");
  return data.data.url;
}

export default function EquipmentForm({ item }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("file");
    form.delete("file");
    setBusy(true);
    setError("");
    try {
      const values = Object.fromEntries(form);
      values.image = file.size ? await uploadImage(file) : item.image;
      await apiFetch(item ? `/api/equipment/${item._id}` : "/api/equipment", await getToken(), {
        method: item ? "PATCH" : "POST",
        body: JSON.stringify(values),
      });
      if (item) router.back();
    else router.push("/dashboard/my-equipment");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="grid max-w-3xl gap-4 sm:grid-cols-2">
      {INPUTS.map(([name, label, type = "text"]) => (
        <label key={name} className="font-semibold">
          {label}
          <input name={name} type={type} min={name === "quantity" ? 0 : 1} step={name === "rentalPrice" ? "0.01" : undefined} defaultValue={item?.[name]} required className={field} />
        </label>
      ))}
      {SELECTS.map(([name, label, options]) => (
        <label key={name} className="font-semibold">
          {label}
          <select name={name} defaultValue={item?.[name]} className={field}>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
      <label className="font-semibold">
        Equipment image
        <input name="file" type="file" accept="image/*" required={!item} className={field} />
      </label>
      {[["description", "Description"], ["terms", "Rental terms and conditions"]].map(([name, label]) => (
        <label key={name} className="font-semibold sm:col-span-2">
          {label}
          <textarea name={name} rows={3} maxLength={2000} defaultValue={item?.[name]} required className={field} />
        </label>
      ))}
      <p className="sm:col-span-2">Your name and email are saved as the owner. The listing stays pending until an admin approves it.</p>
      {error && <p className="text-red-600 sm:col-span-2" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-stone-900 hover:bg-amber-300 disabled:opacity-60 sm:col-span-2">
        {busy ? "Saving..." : "Save equipment"}
      </button>
    </form>
  );
}