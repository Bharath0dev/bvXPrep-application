import JobSection from "@/components/JobSection";
import SectionTiles from "@/components/SectionTiles";
import { countJobs, listJobs, type Job } from "@/lib/jobs";
import { POST_TYPES, POST_TYPE_KEYS, listingPath, type PostType } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

const UPDATE_TYPES: PostType[] = ["admit-card", "result", "answer-key"];

export default async function Home() {
  const [allIndia, telangana, others, counted, ...updates] = await Promise.all([
    listJobs({ postType: "job", type: "all-india", limit: 6 }),
    listJobs({ postType: "job", type: "state", state: "Telangana", limit: 6 }),
    listJobs({ postType: "job", type: "state", excludeState: "Telangana", limit: 60 }),
    Promise.all(POST_TYPE_KEYS.map((t) => countJobs({ postType: t }))),
    ...UPDATE_TYPES.map((t) => listJobs({ postType: t, limit: 3 })),
  ]);
  const counts = Object.fromEntries(POST_TYPE_KEYS.map((t, i) => [t, counted[i]])) as Record<PostType, number>;
  const byState = new Map<string, Job[]>();
  for (const j of others) {
    const list = byState.get(j.state ?? "Other") ?? [];
    if (list.length < 3) list.push(j);
    byState.set(j.state ?? "Other", list);
  }
  return (
    <>
      <section className="mb-5 rounded-3xl sm:mb-6 bg-gradient-to-br from-slate-900 via-primary-900 to-primary-600 p-5 text-white shadow-lg sm:p-8 lg:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Government job alerts, made simple</h1>
        <p className="mt-3 max-w-2xl text-primary-100 lg:text-lg">
          Last date, vacancies and eligibility at a glance. Every alert links to the official notification.
        </p>
      </section>
      <SectionTiles counts={counts} />
      <JobSection title="All India Jobs" href="/all-india-jobs" jobs={allIndia} />
      <JobSection title="Telangana Jobs" href="/telangana-jobs" jobs={telangana} />
      {UPDATE_TYPES.map((t, i) => (
        <JobSection key={t} title={`Latest ${POST_TYPES[t].plural}`} href={listingPath(t)} jobs={updates[i]} />
      ))}
      {[...byState.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([state, jobs]) => (
        <JobSection key={state} title={`${state} Jobs`} href={`/jobs?state=${encodeURIComponent(state)}`} jobs={jobs} />
      ))}
    </>
  );
}
