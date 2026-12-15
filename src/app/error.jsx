"use client";

export default function ErrorPage({ reset }) {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-4">This page could not be shown. Try loading it again.</p>
      <button onClick={() => reset()} className="mt-8 rounded-md bg-amber-400 px-6 py-3 font-semibold text-stone-900 hover:bg-amber-300">
        Try again
      </button>
    </section>
  );
}