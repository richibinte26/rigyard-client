"use client";

import { useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

const date = (value) => new Date(value).toLocaleDateString("en-GB", { timeZone: "UTC" });

export default function EquipmentRentalsPage() {
  const [rentals, setRentals] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getToken().then((t) => apiFetch("/api/bookings/owner", t)).then(setRentals).catch((e) => setError(e.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!rentals) return <p>Loading rentals...</p>;

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">My Equipment Rental</h1>
      {rentals.length === 0 ? <p>No one has rented your equipment yet.</p> : (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead>
              <tr className="border-b">{["Customer", "Equipment", "Duration", "Quantity", "Amount", "Payment", "Booking"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rentals.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-3">{r.customer?.name}<br />{r.customer?.email}<br />{r.contactNumber}</td>
                  <td className="p-3">{r.equipmentName}</td>
                  <td className="p-3">{date(r.startDate)} to {date(r.endDate)}</td>
                  <td className="p-3">{r.quantity}</td>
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