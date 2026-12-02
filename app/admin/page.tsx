import AdminJobTable from "@/components/AdminJobTable";
import { requireAdmin } from "@/lib/auth";
import { daysLeft, formatDate, listJobs } from "@/lib/jobs";
import { POST_TYPES, detailPath } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  await requireAdmin();
  const jobs = await listJobs({ includeDrafts: true, limit: 500 });
  const rows = jobs.map((j) => ({
    id: j.id,
    href: detailPath(j),
    title: j.title,
    organization: j.organization,
    type: `${POST_TYPES[j.post_type].label} · ${j.scope === "all-india" ? "All India" : (j.state ?? "State")}`,
    lastDate: formatDate(j.last_date),
    published: j.published,
    closed: j.post_type === "job" && (daysLeft(j.last_date) ?? 0) < 0,
  }));
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Alerts ({jobs.length})</h1>
      <AdminJobTable rows={rows} />
    </>
  );
}
