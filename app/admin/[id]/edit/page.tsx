import { notFound } from "next/navigation";
import Link from "next/link";
import JobForm from "@/components/JobForm";
import JobHistory from "@/components/JobHistory";
import { requireAdmin } from "@/lib/auth";
import { getOptions } from "@/lib/options";
import { getJobById, listHistory, listRecruitments } from "@/lib/jobs";
import { saveJob } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  const job = Number.isInteger(id) ? await getJobById(id) : null;
  if (!job) notFound();
  const history = await listHistory(job.id);
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Edit post</h1>
        <Link href={`/admin/${job.id}/preview`} className="rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold hover:bg-slate-50">Preview</Link>
      </div>
      <JobForm job={job} action={saveJob.bind(null, job.id)} options={await getOptions()} recruitments={await listRecruitments()} />
      <JobHistory entries={history} />
    </>
  );
}
