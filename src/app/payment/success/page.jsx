"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, getToken } from "@/lib/apiFetch";

export default function PaymentSuccessPage() {
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function confirm() {
      try {
        const sessionId = new URLSearchParams(window.location.search).get("session_id");
        const token = await getToken();
        if (!token) return window.location.assign("/login");
        setPayment(await apiFetch("/api/bookings/confirm", token, { method: "POST", body: JSON.stringify({ sessionId }) }));
      } catch (err) {
        setError(err.message);
      }
    }
    confirm();
  }, []);

  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      {error && <p role="alert">{error}. Reload the page to try again.</p>}
      {!error && !payment && <p>Confirming your payment...</p>}
      {payment && (
        <>
          <h1 className="text-3xl font-bold">Payment successful</h1>
          <p className="mt-4">You paid ${payment.amount} for {payment.equipmentName}.</p>
          <p className="mt-2 break-all text-sm">Transaction: {payment.transactionId}</p>
          <Link href="/equipment" className="mt-8 inline-block rounded-md bg-amber-400 px-6 py-3 font-semibold text-stone-900">
            Browse more equipment
          </Link>
        </>
      )}
    </section>
  );
}