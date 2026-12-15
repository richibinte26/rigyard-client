"use client";

import { useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

const FIELDS = [["name", "Name"], ["image", "Profile image URL"], ["phone", "Phone number"], ["address", "Address"]];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getToken()
      .then((token) => apiFetch("/api/users/me", token))
      .then((data) => setUser(data.user ?? data))
      .catch((err) => setMessage(err.message));
  }, []);

  async function save(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await apiFetch("/api/users/me", await getToken(), { method: "PATCH", body: JSON.stringify(values) });
      setUser({ ...user, ...values });
      setMessage("Profile saved");
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (!user) return <p>{message || "Loading profile..."}</p>;

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Profile</h1>
      {user.image && <img src={user.image} alt="" className="mb-4 size-24 rounded-full object-cover" />}
      <p className="mb-4">{user.email}</p>
      <form onSubmit={save} className="space-y-4">
        {FIELDS.map(([key, label]) => (
          <label key={key} className="block font-semibold">
            {label}
            <input name={key} defaultValue={user[key] ?? ""} required={key === "name"} className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-normal text-stone-900" />
          </label>
        ))}
        <button type="submit" className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-stone-900 hover:bg-amber-300">Save profile</button>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}