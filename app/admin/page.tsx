import Link from "next/link";
import AdminJobTable from "@/components/AdminJobTable";
import { requireAdmin } from "@/lib/auth";
import { type PublishStatus, formatDateTimeIST, isScheduled, jobStatus } from "@/lib/jobMeta";
import { adminStats, formatDate, listJobs } from "@/lib/jobs";
import { POST_TYPES, detailPath } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

const FILTERS = ["pending", "draft", "published", "scheduled", "cancelled"] as const;
type Filter = (typeof FILTERS)[number];

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ filter?: string; msg?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const filter = (FILTERS as readonly string[]).includes(sp.filter ?? "") ? (sp.filter as Filter) : undefined;
  const [stats, jobs] = await Promise.all([
    adminStats(),
    listJobs({ includeDrafts: true, publishState: filter, limit: 500 }),
  ]);
  const rows = jobs.map((j) => ({
    id: j.id,
    href: detailPath(j),
    title: j.title,
    organization: j.organization,
    type: `${POST_TYPES[j.post_type].label} · ${j.scope === "all-india" ? "All India" : (j.state ?? "State")}`,
    lastDate: formatDate(j.last_date),
    status: j.status as PublishStatus,
    scheduledFor: isScheduled(j.status, j.publish_at) && j.publish_at ? formatDateTimeIST(j.publish_at) : null,
    verified: !!j.last_verified_at,
    closed: j.post_type === "job" && jobStatus(j.start_date, j.last_date) === "closed",
  }));
  const cards: { label: string; n: number; tone: string; filter?: Filter }[] = [
    { label: "Published", n: stats.published, tone: "border-t-green-500", filter: "published" },
    { label: "Pending review", n: stats.pending, tone: "border-t-amber-500", filter: "pending" },
    { label: "Drafts", n: stats.draft, tone: "border-t-slate-400", filter: "draft" },
    { label: "Scheduled", n: stats.scheduled, tone: "border-t-blue-500", filter: "scheduled" },
    { label: "Closing soon", n: stats.closing_soon, tone: "border-t-red-500" },
    { label: "Needs verification", n: stats.needs_verification, tone: "border-t-orange-500" },
  ];
  return (
    <>
      {sp.msg && <p role="status" className="mb-4 rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-800">{sp.msg}</p>}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((c) => {
          const inner = (
            <div className={`rounded-xl border border-slate-200 border-t-4 bg-white p-3 shadow-sm ${c.tone} ${c.filter && filter === c.filter ? "ring-2 ring-primary-500" : ""}`}>
              <div className="text-2xl font-extrabold">{c.n}</div>
              <div className="text-xs uppercase tracking-wide text-slate-600">{c.label}</div>
            </div>
          );
          return c.filter ? <Link key={c.label} href={`/admin?filter=${c.filter}`}>{inner}</Link> : <div key={c.label}>{inner}</div>;
        })}
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">
          {filter ? `${filter[0].toUpperCase()}${filter.slice(1)} posts` : "All posts"} ({rows.length})
        </h1>
        {filter && <Link href="/admin" className="text-sm font-semibold text-primary-700 hover:underline">Show all</Link>}
      </div>
      <AdminJobTable rows={rows} />
    </>
  );
}
