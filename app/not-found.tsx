import Link from "next/link";
import { POST_TYPES, POST_TYPE_KEYS, listingPath } from "@/lib/postTypes";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl py-8 text-center sm:py-14">
      <p className="text-5xl font-extrabold text-primary-600">404</p>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">We could not find that page</h1>
      <p className="mt-2 text-slate-600">
        The link may be old, the notification may have been removed, or the address may have a typo.
      </p>
      <form action="/jobs" className="mx-auto mt-6 flex max-w-md gap-2">
        <input
          name="q" placeholder="Search job notifications" aria-label="Search job notifications"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm"
        />
        <button className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white">Search</button>
      </form>
      <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold">
        <Link href="/" className="rounded-full bg-slate-900 px-4 py-1.5 text-white">Home</Link>
        {POST_TYPE_KEYS.map((t) => (
          <Link key={t} href={listingPath(t)} className="rounded-full bg-white px-4 py-1.5 text-slate-700 ring-1 ring-slate-200 hover:bg-primary-50">
            {POST_TYPES[t].plural}
          </Link>
        ))}
      </div>
    </section>
  );
}
