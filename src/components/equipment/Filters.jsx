import Form from "next/form";
import Link from "next/link";

const CATEGORIES = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
];

const field = "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-stone-900";

export default function Filters({ values }) {
  return (
    <Form action="/equipment" className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <input name="search" defaultValue={values.search} placeholder="Search name or location" aria-label="Search" className={`${field} lg:col-span-2`} />

      <select name="category" defaultValue={values.category} aria-label="Category" className={field}>
        <option value="">All categories</option>
        {CATEGORIES.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>

      <select name="type" defaultValue={values.type} aria-label="Rental type" className={field}>
        <option value="">Any rental type</option>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
      </select>

      <input name="minPrice" type="number" min="0" defaultValue={values.minPrice} placeholder="Min price" aria-label="Minimum price" className={field} />
      <input name="maxPrice" type="number" min="0" defaultValue={values.maxPrice} placeholder="Max price" aria-label="Maximum price" className={field} />

      <select name="availability" defaultValue={values.availability} aria-label="Availability" className={field}>
        <option value="">Any availability</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>

      <select name="sort" defaultValue={values.sort} aria-label="Sort by" className={field}>
        <option value="newest">Recently added</option>
        <option value="price_asc">Price: low to high</option>
        <option value="price_desc">Price: high to low</option>
      </select>

      <button type="submit" className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-stone-900 hover:bg-amber-300">
        Apply filters
      </button>
      <Link href="/equipment" className="self-center font-semibold underline">
        Clear filters
      </Link>
    </Form>
  );
}