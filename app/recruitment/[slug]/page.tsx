import Link from "next/link";
import { notFound } from "next/navigation";
import RecruitmentTimeline from "@/components/RecruitmentTimeline";
import { getRecruitmentBySlug, listRecruitmentPosts } from "@/lib/jobs";
import { POST_TYPES, detailPath } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function load({ params }: Props) {
  const recruitment = await getRecruitmentBySlug((await params).slug);
  if (!recruitment) return null;
  const posts = await listRecruitmentPosts(recruitment.id);
  return posts.length ? { recruitment, posts } : null;
}

export async function generateMetadata(p: Props) {
  const data = await load(p);
  if (!data) return {};
  const { recruitment } = data;
  return {
    title: `${recruitment.name}: notification, admit card, answer key and result`,
    description: `Every update for ${recruitment.name} (${recruitment.organization}) in one place: notification, admit card, answer key and result.`,
    alternates: { canonical: `/recruitment/${recruitment.slug}` },
  };
}

export default async function RecruitmentPage(p: Props) {
  const data = await load(p);
  if (!data) notFound();
  const { recruitment, posts } = data;
  return (
    <article className="mx-auto max-w-3xl xl:max-w-4xl">
      <nav aria-label="Breadcrumb" className="text-sm text-indigo-700">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1.5 text-slate-400">/</span>
        <span className="text-slate-500">Recruitments</span>
      </nav>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{recruitment.name}</h1>
      <p className="text-slate-500">{recruitment.organization}</p>
      <RecruitmentTimeline recruitment={recruitment} posts={posts} heading={false} />
      <section className="mt-8">
        <h2 className="mb-2 border-l-4 border-indigo-500 pl-3 text-xl font-bold">All updates</h2>
        <ul className="space-y-3">
          {posts.map((x) => (
            <li key={x.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{POST_TYPES[x.post_type].label}</p>
              <Link href={detailPath(x)} className="font-bold hover:underline">{x.title}</Link>
              <p className="mt-1 line-clamp-2 text-sm text-slate-700">{x.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
