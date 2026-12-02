import Link from "next/link";
import { type Job, daysLeft, formatDate } from "@/lib/jobs";
import { POST_TYPES, detailPath } from "@/lib/postTypes";

export function DeadlineBadge({ last }: { last: string | null }) {
  const d = daysLeft(last);
  if (d === null) return null;
  if (d < 0)
    return <span className="whitespace-nowrap rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-600">Closed</span>;
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        d <= 7 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
      }`}
    >
      {d === 0 ? "Last day today" : `${d} day${d === 1 ? "" : "s"} left`}
    </span>
  );
}

export function ScopeBadge({ job }: { job: Job }) {
  return (
    <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
      {job.scope === "all-india" ? "All India" : job.state}
    </span>
  );
}

export default function JobCard({ job }: { job: Job }) {
  const isJob = job.post_type === "job";
  const closed = isJob && (daysLeft(job.last_date) ?? 0) < 0;
  return (
    <Link
      href={detailPath(job)}
      className={`relative block rounded-2xl border border-l-4 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5 ${
        closed
          ? "border-slate-300 border-l-slate-400 bg-slate-100 text-slate-600"
          : "border-slate-200 border-l-primary-500 bg-white"
      }`}
    >
      {closed && (
        <span className="absolute right-3 top-3 rounded bg-slate-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          Closed
        </span>
      )}
      <div className="mb-2 flex flex-wrap items-center gap-2 pr-16">
        <ScopeBadge job={job} />
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{job.category}</span>
        {isJob && !closed && <DeadlineBadge last={job.last_date} />}
      </div>
      <h3 className={`text-lg font-bold leading-snug ${closed ? "text-slate-600 line-through decoration-slate-400" : "text-slate-900"}`}>{job.title}</h3>
      <p className="text-sm text-slate-600">{job.organization}</p>
      <p className={`mt-2 line-clamp-2 ${closed ? "text-slate-600" : "text-slate-700"}`}>{job.summary}</p>
      <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 text-sm">
        {isJob ? <span className="text-slate-600">Posts: <b className={closed ? "text-slate-600" : "text-slate-900"}>{job.vacancies ?? "—"}</b></span> : <span />}
        <span className="text-slate-600">{POST_TYPES[job.post_type].dateLabel}: <b className={closed ? "text-slate-700" : "text-slate-900"}>{formatDate(job.last_date)}</b></span>
      </div>
    </Link>
  );
}
