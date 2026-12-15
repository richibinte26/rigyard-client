"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const token = await getToken();
      const me = await apiFetch("/api/users/me", token);
      const role = (me.user ?? me).role;
      setData(await apiFetch(`/api/analytics/${role}`, token));
    }
    load().catch((e) => setError(e.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading analytics...</p>;

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-stone-200 bg-white p-5 text-stone-900">
            <p className="text-stone-600">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-xl font-bold">{data.chartTitle}</h2>
      {data.monthly.length === 0 ? (
        <p>The chart will appear after the first booking.</p>
      ) : (
        <div className="h-72 rounded-lg border border-stone-200 bg-white p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.monthly}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name={data.chartTitle} fill="#f59e0b" maxBarSize={60} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </>
  );
}