"use client";

import AdminTable from "@/components/dashboard/AdminTable";

export default function UsersPage() {
  return (
    <AdminTable
      title="All Users"
      path="/api/admin/users"
      headings={["Name", "Email", "Role", "Registered", "Manage"]}
      renderRow={(user, act) => (
        <>
          <td className="p-3">{user.name}</td>
          <td className="p-3">{user.email}</td>
          <td className="p-3">
            <select aria-label={`Role of ${user.name}`} value={user.role} onChange={(e) => act(`/api/admin/users/${user._id}`, "PATCH", { role: e.target.value })} className="rounded-md border bg-white p-1 text-stone-900">
              <option value="customer">Customer</option>
              <option value="owner">Owner</option>
              <option value="admin">Admin</option>
            </select>
          </td>
          <td className="p-3">{user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB") : "Unknown"}</td>
          <td className="p-3">
            <button onClick={() => act(`/api/admin/users/${user._id}`, "PATCH", { status: user.status === "blocked" ? "active" : "blocked" })} className="font-semibold underline">
              {user.status === "blocked" ? "Unblock" : "Block"}
            </button>
          </td>
        </>
      )}
    />
  );
}