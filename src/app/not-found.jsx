import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4">Check the address, or go back to the home page.</p>
      <Link href="/" className="mt-8 inline-block rounded-md bg-amber-400 px-6 py-3 font-semibold text-stone-900 hover:bg-amber-300">
        Go home
      </Link>
    </section>
  );
}