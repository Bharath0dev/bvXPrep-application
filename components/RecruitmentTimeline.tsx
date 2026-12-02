import Link from "next/link";
import { type Job, type Recruitment, formatDate } from "@/lib/jobs";
import { POST_TYPES, STAGE_ORDER, detailPath } from "@/lib/postTypes";

// One row per stage (notification, admit card, answer key, result); missing stages show as "not published yet".
export default function RecruitmentTimeline({
  recruitment, posts, currentId, heading = true,
}: { recruitment: Recruitment; posts: Job[]; currentId?: number; heading?: boolean }) {
  return (
    <section className="mt-8">
      {heading && (
        <h2 className="mb-3 border-l-4 border-indigo-500 pl-3 text-xl font-bold">
          Recruitment timeline:{" "}
          <Link href={`/recruitment/${recruitment.slug}`} className="text-indigo-700 hover:underline">{recruitment.name}</Link>
        </h2>
      )}
      <ol className="relative ml-3 space-y-4 border-l-2 border-indigo-200 pl-6">
        {STAGE_ORDER.flatMap((type) => {
          const stage = posts.filter((p) => p.post_type === type);
          if (stage.length === 0)
            return [
              <li key={type} className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-slate-300 bg-white" />
                <p className="text-sm font-semibold text-slate-400">{POST_TYPES[type].label}</p>
                <p className="text-sm text-slate-400">Not published yet</p>
              </li>,
            ];
          return stage.map((p) => (
            <li key={p.id} className="relative">
              <span className={`absolute -left-[33px] top-1.5 h-3 w-3 rounded-full ${p.id === currentId ? "bg-indigo-600 ring-4 ring-indigo-200" : "bg-indigo-400"}`} />
              <p className="text-sm font-semibold text-indigo-700">{POST_TYPES[type].label}</p>
              {p.id === currentId ? (
                <p className="font-bold text-slate-900">{p.title} <span className="text-xs font-semibold text-slate-500">(this page)</span></p>
              ) : (
                <Link href={detailPath(p)} className="font-semibold text-slate-900 hover:underline">{p.title}</Link>
              )}
              {p.last_date && (
                <p className="text-sm text-slate-600">{POST_TYPES[type].dateLabel}: {formatDate(p.last_date)}</p>
              )}
            </li>
          ));
        })}
      </ol>
    </section>
  );
}
