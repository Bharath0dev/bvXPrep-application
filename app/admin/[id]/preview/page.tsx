import Link from "next/link";
import { notFound } from "next/navigation";
import PostDetail from "@/components/PostDetail";
import { requireAdmin } from "@/lib/auth";
import { getJobById } from "@/lib/jobs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Preview", robots: { index: false } };

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  const job = Number.isInteger(id) ? await getJobById(id) : null;
  if (!job) notFound();
  return (
    <>
      <Link href={`/admin/${job.id}/edit`} className="mb-4 inline-block text-sm font-semibold text-primary-700 hover:underline">← Back to edit</Link>
      <PostDetail job={job} preview />
    </>
  );
}
