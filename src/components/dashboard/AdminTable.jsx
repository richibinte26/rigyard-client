"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

// Loads a list and renders it as a table. act() sends a change, then reloads
export default function AdminTable({ title, path, headings, renderRow }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setRows(await apiFetch(path, await getToken()));
  }, [path]);

  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, [load]);

  async function act(url, method, body) {
    setError("");
    try {
      await apiFetch(url, await getToken(), { method, body: body && JSON.stringify(body) });
    } catch (e) {
      setError(e.message);
    }
    await load().catch((e) => setError(e.message));
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">{title}</h1>
      {error && <p className="mb-4 text-red-600" role="alert">{error}</p>}
      {!rows && !error && <p>Loading...</p>}
      {rows?.length === 0 && <p>Nothing to show yet.</p>}
      {rows?.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead>
              <tr className="border-b">{headings.map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row) => <tr key={row._id} className="border-b">{renderRow(row, act)}</tr>)}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}