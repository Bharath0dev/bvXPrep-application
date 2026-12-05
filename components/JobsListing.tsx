import Link from "next/link";
import JobCard from "@/components/JobCard";
import FilterPanel from "@/components/FilterPanel";
import Pagination from "@/components/Pagination";
import { countJobs, listDepartments, listJobs, type JobFilters } from "@/lib/jobs";
import { EMPLOYMENT_TYPES, STATUS_LABELS, type JobStatus } from "@/lib/jobMeta";
import { getOptions } from "@/lib/options";
import { FEATURED_STATES, POST_TYPES, POST_TYPE_KEYS, SCOPES, listingPath, listingTitle, type PostType, type Scope } from "@/lib/postTypes";

const PER_PAGE = 20;

export type ListingSearchParams = {
  state?: string; q?: string; category?: string; page?: string;
  status?: string; education?: string; department?: string; employment?: string; sort?: string;
};

const pick = <T extends string>(v: string | undefined, allowed: readonly T[]): T | undefined =>
  allowed.includes(v as T) ? (v as T) : undefined;

const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm";

export default async function JobsListing({
  postType, scope, sp,
}: {
  postType: PostType;
  scope: Scope;
  sp: ListingSearchParams;
}) {
  const basePath = listingPath(postType, scope);
  const isJob = postType === "job";
  const options = await getOptions();
  const fixedState = SCOPES.find((s) => s.key === scope)?.state;
  const showStateFilter = scope === "all" || scope === "other-states";
  const isFeatured = (s: string) => (FEATURED_STATES as readonly string[]).includes(s);
  // On "Other States" the state list leaves out the states that have their own pages.
  const stateChoices = scope === "other-states" ? options.states.filter((s) => !isFeatured(s)) : options.states;
  const stateParam = showStateFilter && sp.state && !(scope === "other-states" && isFeatured(sp.state)) ? sp.state : undefined;
  const filters: JobFilters = {
    postType,
    type: scope === "all" ? undefined : scope === "all-india" ? "all-india" : "state",
    state: fixedState ?? stateParam,
    excludeStates: scope === "other-states" ? [...FEATURED_STATES] : undefined,
    q: sp.q || undefined,
    category: sp.category || undefined,
    ...(isJob && {
      status: pick(sp.status, Object.keys(STATUS_LABELS) as JobStatus[]),
      education: pick(sp.education, options.education),
      employmentType: pick(sp.employment, Object.keys(EMPLOYMENT_TYPES)),
      department: sp.department || undefined,
    }),
  };
  const sort = pick(sp.sort, ["latest", "deadline"] as const);
  const departments = isJob ? await listDepartments("job") : [];
  const total = await countJobs(filters);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(Math.max(1, Number(sp.page) || 1), totalPages);
  const jobs = await listJobs({ ...filters, sort, limit: PER_PAGE, offset: (page - 1) * PER_PAGE });
  const activeFilters = [stateParam, sp.category, isJob && sp.status, isJob && sp.education, isJob && sp.employment, isJob && sp.department, isJob && sort === "deadline" && sort].filter(Boolean).length;
  const heading = stateParam ? `${stateParam} ${POST_TYPES[postType].plural}` : listingTitle(postType, scope);

  return (
    <>
      <h1 className="text-3xl font-bold">{heading}</h1>
      <p className="mt-1 max-w-2xl text-slate-600">{POST_TYPES[postType].blurb}</p>

      {/* Type tabs */}
      <div className="no-scrollbar mt-4 flex gap-0 overflow-x-auto overflow-y-hidden border-b sm:gap-1 border-slate-300">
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

      <form action={basePath} className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3 xl:grid-cols-4">
        <input name="q" defaultValue={sp.q} placeholder="Search by name or organisation" className={`${field} sm:col-span-2 lg:col-span-3 xl:col-span-4`} />
        <FilterPanel activeCount={activeFilters}>
        {showStateFilter && (
          <select name="state" defaultValue={stateParam ?? ""} className={field} aria-label="State">
            <option value="">All states</option>
            {stateChoices.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
        <select name="category" defaultValue={sp.category ?? ""} className={field} aria-label="Category">
          <option value="">All categories</option>
          {options.categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        {isJob && (
          <>
            <select name="status" defaultValue={sp.status ?? ""} className={field} aria-label="Status">
              <option value="">Any status</option>
              {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <select name="education" defaultValue={sp.education ?? ""} className={field} aria-label="Qualification">
              <option value="">Any qualification</option>
              {options.education.map((e) => <option key={e}>{e}</option>)}
            </select>
            <select name="employment" defaultValue={sp.employment ?? ""} className={field} aria-label="Employment type">
              <option value="">Any employment type</option>
              {Object.entries(EMPLOYMENT_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            {departments.length > 0 && (
              <select name="department" defaultValue={sp.department ?? ""} className={field} aria-label="Department">
                <option value="">All departments</option>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </select>
            )}
            <select name="sort" defaultValue={sort ?? "latest"} className={field} aria-label="Sort by">
              <option value="latest">Newest first</option>
              <option value="deadline">Closing soonest</option>
            </select>
          </>
        )}
        </FilterPanel>
        <button className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 sm:col-span-2 lg:col-span-1">Filter</button>
      </form>

      {jobs.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Nothing here yet. Check back soon.
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-500">{total} notification{total === 1 ? "" : "s"}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>
          <Pagination
            page={page} totalPages={totalPages} basePath={basePath}
            params={{
              state: stateParam, q: sp.q, category: sp.category,
              ...(isJob && { status: sp.status, education: sp.education, employment: sp.employment, department: sp.department, sort: sp.sort }),
            }}
          />
        </>
      )}
    </>
  );
}
