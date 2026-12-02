import Link from "next/link";
import { notFound } from "next/navigation";
import { DeadlineBadge } from "@/components/JobCard";
import { daysLeft, formatDate, getJobBySlug } from "@/lib/jobs";
import { POST_TYPES, listingPath, typeFromBase } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ section: string; slug: string }> };

async function load({ params }: Params) {
  const { section, slug } = await params;
  const type = typeFromBase(section);
  if (!type) return null;
  const job = await getJobBySlug(slug);
  return job && job.post_type === type ? job : null;
}

export async function generateMetadata(p: Params) {
  const job = await load(p);
  return job ? { title: job.title, description: job.summary } : {};
}

export default async function PostDetail(p: Params) {
  const job = await load(p);
  if (!job) notFound();
  const t = POST_TYPES[job.post_type];
  const isJob = job.post_type === "job";
  const closed = isJob && (daysLeft(job.last_date) ?? 0) < 0;

  const facts: [string, string | null][] = [
    [t.dateLabel, formatDate(job.last_date)],
    ["Vacancies", job.vacancies],
    ["Qualification", job.qualification],
    ["Salary", job.salary],
    ["Age limit", job.age_limit],
    ["Application fee", job.fee],
    ["Start date", job.start_date ? formatDate(job.start_date) : null],
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={listingPath(job.post_type, "all")} className="text-sm text-indigo-700 hover:underline">← All {t.plural.toLowerCase()}</Link>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-white">{t.label}</span>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-indigo-700">{job.scope === "all-india" ? "All India" : job.state}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5">{job.category}</span>
        {isJob && <DeadlineBadge last={job.last_date} />}
      </div>
      {closed && (
        <div className="mt-3 rounded-xl border border-slate-300 bg-slate-200 px-4 py-3 font-semibold text-slate-700">
          ⛔ This notification is closed. The last date was {formatDate(job.last_date)}.
        </div>
      )}
      <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{job.title}</h1>
      <p className="text-slate-500">{job.organization}</p>

      <section className="mt-5">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">Key facts</h2>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {facts.filter(([, v]) => v && v !== "—").map(([k, v]) => (
            <div key={k} className="rounded-xl border border-slate-200 border-t-4 border-t-indigo-500 bg-white p-3 shadow-sm">
              <dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt>
              <dd className="mt-0.5 font-bold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-5 flex flex-wrap gap-3">
        {job.official_link && !closed && (
          <a href={job.official_link} target="_blank" rel="noopener noreferrer nofollow"
             className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">
            {t.cta}
          </a>
        )}
        {job.notification_link && (
          <a href={job.notification_link} target="_blank" rel="noopener noreferrer nofollow"
             className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold hover:bg-slate-50">
            Official notification (PDF)
          </a>
        )}
      </div>

      <section className="mt-8">
        <h2 className="mb-2 border-l-4 border-indigo-500 pl-3 text-xl font-bold">Summary</h2>
        <p className="rounded-xl bg-white p-4 text-slate-700 shadow-sm">{job.summary}</p>
      </section>

      {job.key_points.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-2 border-l-4 border-indigo-500 pl-3 text-xl font-bold">Key points</h2>
          <ul className="list-disc space-y-1 pl-5 text-slate-700">
            {job.key_points.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </section>
      )}

      {job.how_to_apply && (
        <section className="mt-8">
          <h2 className="mb-2 border-l-4 border-indigo-500 pl-3 text-xl font-bold">{isJob ? "How to apply" : "How to check"}</h2>
          <ol className="list-decimal space-y-1 pl-5 text-slate-700">
            {job.how_to_apply.split("\n").filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </section>
      )}

      <p className="mt-10 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
        Details can change. Always confirm on the official website before you act.
      </p>
    </article>
  );
}
