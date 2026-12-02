import { notFound } from "next/navigation";
import PostDetail from "@/components/PostDetail";
import { getJobBySlug } from "@/lib/jobs";
import { detailPath, typeFromBase } from "@/lib/postTypes";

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
  if (!job) return {};
  return { title: job.title, description: job.summary, alternates: { canonical: detailPath(job) } };
}

export default async function PostPage(p: Params) {
  const job = await load(p);
  if (!job) notFound();
  return <PostDetail job={job} />;
}
