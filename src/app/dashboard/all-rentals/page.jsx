"use client";

import AdminTable from "@/components/dashboard/AdminTable";

const date = (value) => new Date(value).toLocaleDateString("en-GB", { timeZone: "UTC" });

export default function AllRentalsPage() {
  return (
    <AdminTable
      title="All Rentals"
      path="/api/admin/bookings"
      headings={["Customer", "Owner", "Equipment", "Duration", "Amount", "Payment", "Booking"]}
      renderRow={(r, act) => (
        <>
          <td className="p-3">{r.customer?.name}<br />{r.customer?.email}</td>
          <td className="p-3">{r.owner?.name}<br />{r.owner?.email}</td>
          <td className="p-3">{r.equipmentName}</td>
          <td className="p-3">{date(r.startDate)} to {date(r.endDate)}</td>
          <td className="p-3">${r.totalAmount}</td>
          <td className="p-3 capitalize">{r.paymentStatus}</td>
          <td className="p-3">
            <select aria-label={`Status of ${r.equipmentName}`} value={r.bookingStatus} onChange={(e) => act(`/api/admin/bookings/${r._id}`, "PATCH", { bookingStatus: e.target.value })} className="rounded-md border bg-white p-1 text-stone-900">
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </td>
        </>
      )}
    />
  );
}