"use client";

import { useRef, useState } from "react";
import { apiFetch, getToken } from "@/lib/apiFetch";

const field = "mt-1 w-full rounded-md border border-stone-300 px-3 py-2";
const button =
  "rounded-md bg-amber-400 px-4 py-2 font-semibold text-stone-900 hover:bg-amber-300 disabled:opacity-60";

export default function BookingModal({ item }) {
  const dialog = useRef(null);
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    setQuote(null);
    try {
      const data = await apiFetch("/api/bookings/quote", await getToken(), {
        method: "POST",
        body: JSON.stringify({ ...values, equipmentId: item._id }),
      });
      setQuote({ ...data, values });
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }
  async function pay() {
    setBusy(true);
    setError("");
    try {
      const { url } = await apiFetch(
        "/api/bookings/checkout",
        await getToken(),
        {
          method: "POST",
          body: JSON.stringify({ ...quote.values, equipmentId: item._id }),
        },
      );
      window.location.assign(url);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => dialog.current.showModal()}
        disabled={item.quantity < 1}
        className={`mt-6 ${button}`}
      >
        Book now
      </button>

      <dialog
        ref={dialog}
        className="m-auto w-[min(92vw,28rem)] rounded-lg bg-white p-6 text-stone-900 backdrop:bg-black/60"
      >
        <h2 className="mb-4 text-xl font-bold">Book {item.name}</h2>
        {/* Any change clears the old price */}
        <form
          onSubmit={handleSubmit}
          onChange={() => setQuote(null)}
          className="space-y-3"
        >
          <label className="block">
            Rental start date
            <input name="startDate" type="date" required className={field} />
          </label>
          <label className="block">
            Rental end date
            <input name="endDate" type="date" required className={field} />
          </label>
          <label className="block">
            Quantity
            <input
              name="quantity"
              type="number"
              min="1"
              max={item.quantity}
              defaultValue="1"
              required
              className={field}
            />
          </label>
          <label className="block">
            Contact number
            <input name="contactNumber" type="tel" required className={field} />
          </label>
          <label className="block">
            Delivery address
            <input name="address" required className={field} />
          </label>
          <label className="block">
            Additional notes
            <textarea name="notes" maxLength={500} className={field} />
          </label>

          {error && (
            <p className="text-red-700" role="alert">
              {error}
            </p>
          )}
          {quote && (
            <p className="rounded-md bg-amber-50 p-3 font-semibold">
              Total: ${quote.total} for {quote.days} day(s)
            </p>
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => dialog.current.close()}
              className="font-semibold underline"
            >
              Close
            </button>
            {quote ? (
              <button
                key="pay"
                type="button"
                onClick={pay}
                disabled={busy}
                className={button}
              >
                {busy ? "Opening Stripe..." : "Pay with Stripe"}
              </button>
            ) : (
              <button
                key="check"
                type="submit"
                disabled={busy}
                className={button}
              >
                {busy ? "Checking..." : "Check price"}
              </button>
            )}{" "}
          </div>
        </form>
      </dialog>
    </>
  );
}
