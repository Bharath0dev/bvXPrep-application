import AdminJobTable from "@/components/AdminJobTable";
import { requireAdmin } from "@/lib/auth";
import { formatDate, listJobs } from "@/lib/jobs";
import { jobStatus } from "@/lib/jobMeta";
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
    closed: j.post_type === "job" && jobStatus(j.start_date, j.last_date) === "closed",
  }));
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Alerts ({jobs.length})</h1>
      <AdminJobTable rows={rows} />
    </>
  );
}
