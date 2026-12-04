import JobForm from "@/components/JobForm";
import { requireAdmin } from "@/lib/auth";
import { getOptions } from "@/lib/options";
import { listRecruitments } from "@/lib/jobs";
import { saveJob } from "../actions";

export default async function NewJob() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">New post</h1>
      <JobForm action={saveJob.bind(null, null)} options={await getOptions()} recruitments={await listRecruitments()} />
    </>
  );
}
