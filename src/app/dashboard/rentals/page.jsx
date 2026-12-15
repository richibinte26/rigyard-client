"use client";

import { useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

const date = (value) => new Date(value).toLocaleDateString("en-GB", { timeZone: "UTC" });
const HEADINGS = ["Equipment", "Start date", "End date", "Booking date", "Total", "Payment", "Booking"];

export default function RentalsPage() {
  const [rentals, setRentals] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getToken()
      .then((token) => apiFetch("/api/bookings/mine", token))
      .then(setRentals)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!rentals) return <p>Loading rentals...</p>;

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">My Rentals</h1>
      {rentals.length === 0 ? (
        <p>You have no rentals yet. Book an item to see it here.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead>
              <tr className="border-b">{HEADINGS.map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rentals.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-3">{r.equipmentName}</td>
                  <td className="p-3">{date(r.startDate)}</td>
                  <td className="p-3">{date(r.endDate)}</td>
                  <td className="p-3">{date(r.createdAt)}</td>
                  <td className="p-3">${r.totalAmount}</td>
                  <td className="p-3 capitalize">{r.paymentStatus}</td>
                  <td className="p-3 capitalize">{r.bookingStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}