"use client";

import Link from "next/link";
import AdminTable from "@/components/dashboard/AdminTable";

export default function AllEquipmentPage() {
  return (
    <AdminTable
      title="All Equipment"
      path="/api/equipment/manage"
      headings={["Equipment", "Owner", "Category", "Status", "Actions"]}
      renderRow={(item, act) => {
        const url = `/api/equipment/${item._id}`;
        return (
          <>
            
            <td className="p-3">{item.name}</td>
            <td className="p-3">{item.owner?.name}</td>
            <td className="p-3">{item.category}</td>
            <td className="p-3 capitalize">{item.status}</td>
            <td className="space-x-4 p-3 font-semibold">
              <button onClick={() => act(`${url}/status`, "PATCH", { status: "approved" })} className="text-green-700 underline">Approve</button>
              <button onClick={() => act(`${url}/status`, "PATCH", { status: "rejected" })} className="text-amber-700 underline">Reject</button>
              <Link href={`/dashboard/my-equipment/${item._id}`} className="underline">Update</Link>
              <button onClick={() => window.confirm(`Delete ${item.name}?`) && act(url, "DELETE")} className="text-red-600 underline">Delete</button>
            </td>
          </>
        );
      }}
    />
  );
}