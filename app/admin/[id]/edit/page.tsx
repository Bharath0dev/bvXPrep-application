import { notFound } from "next/navigation";
import JobForm from "@/components/JobForm";
import { requireAdmin } from "@/lib/auth";
import { getJobById } from "@/lib/jobs";
import { saveJob } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  const job = Number.isInteger(id) ? await getJobById(id) : null;
  if (!job) notFound();
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Edit alert</h1>
      <JobForm job={job} action={saveJob.bind(null, job.id)} />
    </>
  );
}
