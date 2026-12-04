"use client";

import Link from "next/link";
import { useEffect } from "react";

// Shown inside the normal site layout when a page fails while rendering (for example the database is unreachable).
// The visitor never sees the technical message; the digest links this to the server log.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error ? (error as Error & { digest?: string }).digest : undefined;
  return (
    <section className="mx-auto max-w-xl py-8 text-center sm:py-14">
      <p className="text-5xl font-extrabold text-amber-500">Oops</p>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Something went wrong on our side</h1>
      <p className="mt-2 text-slate-600">
        This is not your fault. Please try again in a moment. If it keeps happening, the notification you want is
        still available on the official website.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button onClick={() => retry()} className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white">Try again</button>
        <Link href="/" className="rounded-lg border border-slate-300 bg-white px-5 py-2 font-semibold text-slate-700 hover:bg-slate-50">Go to the home page</Link>
      </div>
      {digest && <p className="mt-6 text-xs text-slate-400">Reference: {digest}</p>}
    </section>
  );
}
