import Link from "next/link";
import JobCard from "@/components/JobCard";
import Pagination from "@/components/Pagination";
import { countJobs, listJobs, type JobFilters } from "@/lib/jobs";
import { CATEGORIES, STATES } from "@/lib/constants";
import { POST_TYPES, POST_TYPE_KEYS, SCOPES, listingPath, listingTitle, type PostType, type Scope } from "@/lib/postTypes";

const PER_PAGE = 20;

export type ListingSearchParams = { state?: string; q?: string; category?: string; page?: string };

const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm";

export default async function JobsListing({
  postType, scope, sp,
}: {
  postType: PostType;
  scope: Scope;
  sp: ListingSearchParams;
}) {
  const basePath = listingPath(postType, scope);
  const showStateFilter = scope === "all";
  const filters: JobFilters = {
    postType,
    type: scope === "all-india" ? "all-india" : scope === "telangana" ? "state" : undefined,
    state: scope === "telangana" ? "Telangana" : showStateFilter ? sp.state || undefined : undefined,
    q: sp.q || undefined,
    category: sp.category || undefined,
  };
  const total = await countJobs(filters);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(Math.max(1, Number(sp.page) || 1), totalPages);
  const jobs = await listJobs({ ...filters, limit: PER_PAGE, offset: (page - 1) * PER_PAGE });
  const heading = showStateFilter && sp.state ? `${sp.state} ${POST_TYPES[postType].plural}` : listingTitle(postType, scope);

  return (
    <>
      <h1 className="text-3xl font-bold">{heading}</h1>
      <p className="mt-1 max-w-2xl text-slate-600">{POST_TYPES[postType].blurb}</p>

      {/* Type tabs */}
      <div className="mt-4 flex gap-0 overflow-x-auto border-b sm:gap-1 border-slate-300">
        {POST_TYPE_KEYS.map((t) => (
          <Link
            key={t}
            href={listingPath(t, scope)}
            aria-current={t === postType ? "page" : undefined}
            className={`-mb-px whitespace-nowrap border-b-4 px-2.5 py-2.5 text-sm font-bold sm:px-4 sm:text-base ${
              t === postType
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
            }`}
          >
            {POST_TYPES[t].plural}
          </Link>
        ))}
      </div>

      {/* Scope pills */}
      <div className="mb-4 mt-4 flex flex-wrap gap-2">
        {SCOPES.map((s) => (
          <Link
            key={s.key}
            href={listingPath(postType, s.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              s.key === scope ? "bg-indigo-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-indigo-50"
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      <form action={basePath} className="mb-6 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
        <input name="q" defaultValue={sp.q} placeholder="Search by name or organisation" className={field} />
        {showStateFilter && (
          <select name="state" defaultValue={sp.state ?? ""} className={field}>
            <option value="">All states</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
        <select name="category" defaultValue={sp.category ?? ""} className={field}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700">Filter</button>
      </form>

      {jobs.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Nothing here yet. Check back soon.
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-500">{total} notification{total === 1 ? "" : "s"}</p>
          <div className="grid gap-4 sm:grid-cols-2">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>
          <Pagination
            page={page} totalPages={totalPages} basePath={basePath}
            params={{ state: showStateFilter ? sp.state : undefined, q: sp.q, category: sp.category }}
          />
        </>
      )}
    </>
  );
}
