import Link from "next/link";
import JobCard, { DeadlineBadge } from "@/components/JobCard";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  EMPLOYMENT_TYPES, PUBLISH_LABELS, STATUS_LABELS, formatDateTimeIST, isGovHost, isScheduled, istDate, jobStatus, sourceHost, type LabelValue,
} from "@/lib/jobMeta";
import RecruitmentTimeline from "@/components/RecruitmentTimeline";
import TrustStrip from "@/components/TrustStrip";
import { type Job, formatDate, getRecruitmentById, listRecruitmentPosts, listRelated, listUpdates } from "@/lib/jobs";
import { POST_TYPES, detailPath, listingPath } from "@/lib/postTypes";

const NOT_SPECIFIED = "Not specified in official notification";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-2 border-l-4 border-indigo-500 pl-3 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Facts({ rows }: { rows: [string, string | null | undefined][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {rows.map(([k, v]) => (
        <div key={k} className="rounded-xl border border-slate-200 border-t-4 border-t-indigo-500 bg-white p-3 shadow-sm">
          <dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt>
          <dd className={v ? "mt-0.5 font-bold text-slate-900" : "mt-0.5 text-sm italic text-slate-500"}>{v || NOT_SPECIFIED}</dd>
        </div>
      ))}
    </dl>
  );
}

function PairTable({ rows, head }: { rows: LabelValue[]; head: [string, string] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
          <tr><th className="px-4 py-2">{head[0]}</th><th className="px-4 py-2">{head[1]}</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r, i) => (
            <tr key={i}><td className="px-4 py-2">{r.label}</td><td className="px-4 py-2 font-semibold">{r.value}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// JobPosting structured data; only emitted for live jobs with a deadline.
function jobPostingJsonLd(job: Job) {
  if (job.post_type !== "job" || !job.last_date || job.status !== "published") return null;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.notification_date ?? new Date(job.created_at).toISOString().slice(0, 10),
    validThrough: job.last_date,
    employmentType: job.employment_type === "contract" ? "CONTRACTOR" : job.employment_type === "apprenticeship" ? "INTERN" : "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: job.organization },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressCountry: "IN", ...(job.state ? { addressRegion: job.state } : {}) },
    },
    url: SITE_URL + detailPath(job),
  };
}

/** Shared by the public page and the admin preview (which may show unpublished posts). */
export default async function PostDetail({ job, preview = false }: { job: Job; preview?: boolean }) {
  const t = POST_TYPES[job.post_type];
  const isJob = job.post_type === "job";
  const status = jobStatus(job.start_date, job.last_date);
  const cancelled = job.status === "cancelled";
  const closed = isJob && status === "closed";
  const d = job.details ?? {};
  const [related, updates, recruitment] = await Promise.all([
    listRelated(job),
    listUpdates(job.id),
    job.recruitment_id ? getRecruitmentById(job.recruitment_id) : null,
  ]);
  const posts = recruitment ? await listRecruitmentPosts(recruitment.id, preview) : [];
  const ld = jobPostingJsonLd(job);
  const overview: [string, string | null][] = isJob
    ? [
        ["Organisation", job.organization],
        ["Department", job.department],
        ["Notification no.", job.notification_no],
        ["Coverage", job.scope === "all-india" ? "All India" : (job.state ?? "State")],
        ["Employment type", EMPLOYMENT_TYPES[job.employment_type]],
        ...(status ? ([["Status", STATUS_LABELS[status]]] as [string, string][]) : []),
      ]
    : [["Organisation", job.organization], ["Coverage", job.scope === "all-india" ? "All India" : (job.state ?? "State")]];
  const sources = [
    { label: "Official website", host: sourceHost(job.official_link) },
    { label: "Official notification", host: sourceHost(job.notification_link) },
  ].filter((x): x is { label: string; host: string } => !!x.host);
  const where = job.scope === "all-india" ? "All India" : (job.state ?? "State");

  return (
    <article className="mx-auto max-w-3xl xl:max-w-4xl">
      {preview && (
        <div className="mb-4 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
          Preview only. Status: {PUBLISH_LABELS[job.status]}
          {isScheduled(job.status, job.publish_at) && job.publish_at ? ` (goes live ${formatDateTimeIST(job.publish_at)} IST)` : ""}.
          {job.status === "draft" || job.status === "pending" ? " Visitors cannot see this page yet." : ""}
        </div>
      )}
      {ld && !preview && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      )}
      <nav aria-label="Breadcrumb" className="text-sm text-indigo-700">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1.5 text-slate-400">/</span>
        <Link href={listingPath(job.post_type, "all")} className="hover:underline">{t.plural}</Link>
        <span className="mx-1.5 text-slate-400">/</span>
        <span className="text-slate-500">{job.organization}</span>
      </nav>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-white">{t.label}</span>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-indigo-700">{where}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5">{job.category}</span>
        {isJob && job.employment_type !== "regular" && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800">{EMPLOYMENT_TYPES[job.employment_type]}</span>
        )}
        {isJob && !cancelled && <DeadlineBadge start={job.start_date} last={job.last_date} />}
        {cancelled && <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-white">Cancelled</span>}
        {job.last_verified_at && (
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-green-800">✓ Verified {formatDate(job.last_verified_at)}</span>
        )}
      </div>
      {cancelled && (
        <div className="mt-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 font-semibold text-red-800">
          🚫 This notification has been cancelled.{job.correction_note ? ` ${job.correction_note}` : ""}
        </div>
      )}
      {!cancelled && job.correction_note && (
        <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-900">
          <b>Correction{job.corrected_at ? ` (${formatDate(istDate(job.corrected_at))})` : ""}:</b> {job.correction_note}
        </div>
      )}
      {closed && !cancelled && (
        <div className="mt-3 rounded-xl border border-slate-300 bg-slate-200 px-4 py-3 font-semibold text-slate-700">
          ⛔ This notification is closed. The last date was {formatDate(job.last_date)}.
        </div>
      )}
      <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{job.title}</h1>
      <p className="text-slate-500">{job.organization}{job.department ? ` · ${job.department}` : ""}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        {job.official_link && !closed && !cancelled && (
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

      <TrustStrip />

      {recruitment && posts.length > 0 && <RecruitmentTimeline recruitment={recruitment} posts={posts} currentId={job.id} />}

      <Section title="Overview">
        <Facts rows={overview} />
        <p className="mt-3 rounded-xl bg-white p-4 text-slate-700 shadow-sm">{job.summary}</p>
      </Section>

      <Section title="Important dates">
        <Facts rows={[
          ...(isJob ? ([
            ["Notification date", job.notification_date ? formatDate(job.notification_date) : null],
            ["Start date", job.start_date ? formatDate(job.start_date) : null],
          ] as [string, string | null][]) : []),
          [t.dateLabel, job.last_date ? formatDate(job.last_date) : null],
          ...(isJob ? ([["Exam date", job.exam_date ? formatDate(job.exam_date) : null]] as [string, string | null][]) : []),
          ...(d.extra_dates ?? []).map((x): [string, string] => [x.label, x.value]),
        ]} />
      </Section>

      {isJob && (
        <>
          <Section title="Vacancies">
            <Facts rows={[["Total vacancies", job.vacancies]]} />
            {d.vacancy_breakdown && d.vacancy_breakdown.length > 0 && (
              <div className="mt-3"><PairTable rows={d.vacancy_breakdown} head={["Post / category", "Vacancies"]} /></div>
            )}
          </Section>

          <Section title="Eligibility">
            <Facts rows={[
              ["Qualification", job.qualification],
              ["Education levels", job.education_levels.length ? job.education_levels.join(", ") : null],
              ["Age limit", job.age_limit],
            ]} />
          </Section>

          <Section title="Salary and fee">
            <Facts rows={[["Salary / pay scale", job.salary], ["Application fee", job.fee]]} />
            {d.fee_breakdown && d.fee_breakdown.length > 0 && (
              <div className="mt-3"><PairTable rows={d.fee_breakdown} head={["Category", "Fee"]} /></div>
            )}
          </Section>

          {d.selection && d.selection.length > 0 && (
            <Section title="Selection process">
              <ol className="list-decimal space-y-1 pl-5 text-slate-700">{d.selection.map((x, i) => <li key={i}>{x}</li>)}</ol>
            </Section>
          )}
        </>
      )}

      {job.key_points.length > 0 && (
        <Section title="Key points">
          <ul className="list-disc space-y-1 pl-5 text-slate-700">{job.key_points.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Section>
      )}

      {job.how_to_apply && (
        <Section title={isJob ? "How to apply" : "How to check"}>
          <ol className="list-decimal space-y-1 pl-5 text-slate-700">
            {job.how_to_apply.split("\n").filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </Section>
      )}

      {updates.length > 0 && (
        <Section title="Updates and corrections">
          <ul className="space-y-2">
            {updates.map((u) => (
              <li key={u.id} className="rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-sm">
                <span className="mr-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                  {u.kind === "deadline" ? "Deadline" : "Correction"}
                </span>
                <time dateTime={u.created_at} className="text-slate-500">{formatDate(istDate(u.created_at))}</time>
                <p className="mt-1 text-slate-800">{u.note}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Verification">
        <div className="space-y-2 rounded-xl bg-white p-4 text-slate-700 shadow-sm">
          <p>
            <b>Source:</b>{" "}
            {sources.length === 0
              ? "No official link recorded for this post. Confirm details on the recruiting body's own website."
              : sources.map((x, i) => (
                  <span key={x.label}>{i > 0 && "; "}{x.label} ({x.host})</span>
                ))}
          </p>
          {sources.some((x) => !isGovHost(x.host)) && (
            <p className="text-sm text-slate-600">
              Not every recruiter uses a .gov.in or .nic.in address (some banks and boards do not), so check that the
              link is the recruiter&apos;s own website before you enter any details.
            </p>
          )}
          <p>
            {job.last_verified_at ? <>Last verified on <b>{formatDate(job.last_verified_at)}</b>.</> : "Not yet verified by the editorial team. Check the official notification before you act."}{" "}
            <Link href="/how-we-verify" className="font-semibold text-indigo-700 hover:underline">How we verify</Link>
          </p>
        </div>
      </Section>

      {related.length > 0 && (
        <Section title="Related notifications">
          <div className="grid gap-4 sm:grid-cols-2 xl:gap-5">{related.map((r) => <JobCard key={r.id} job={r} />)}</div>
        </Section>
      )}

      <p className="mt-10 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
        Details can change. Always confirm on the official website before you act. {SITE_NAME} is an independent website and is not affiliated with any government body.
      </p>
    </article>
  );
}
