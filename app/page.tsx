import Link from "next/link";
import JobSection from "@/components/JobSection";
import { listJobs, type Job } from "@/lib/jobs";
import { POST_TYPES, listingPath, type PostType } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

const UPDATE_TYPES: PostType[] = ["admit-card", "result", "answer-key"];

export default async function Home() {
  const [allIndia, telangana, others, ...updates] = await Promise.all([
    listJobs({ postType: "job", type: "all-india", limit: 6 }),
    listJobs({ postType: "job", type: "state", state: "Telangana", limit: 6 }),
    listJobs({ postType: "job", type: "state", excludeState: "Telangana", limit: 60 }),
    ...UPDATE_TYPES.map((t) => listJobs({ postType: t, limit: 4 })),
  ]);
  const byState = new Map<string, Job[]>();
  for (const j of others) {
    const list = byState.get(j.state ?? "Other") ?? [];
    if (list.length < 4) list.push(j);
    byState.set(j.state ?? "Other", list);
  }
  return (
    <>
      <section className="mb-10 rounded-3xl bg-gradient-to-br from-slate-900 via-primary-900 to-primary-600 p-6 text-white shadow-lg sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Government job alerts, made simple</h1>
        <p className="mt-3 max-w-2xl text-primary-100">
          Last date, vacancies and eligibility at a glance. Every alert links to the official notification.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/all-india-jobs" className="rounded-full bg-white px-5 py-2 text-primary-700 hover:bg-primary-50">All India Jobs</Link>
          <Link href="/telangana-jobs" className="rounded-full border border-white/40 px-5 py-2 hover:bg-white/10">Telangana Jobs</Link>
          {UPDATE_TYPES.map((t) => (
            <Link key={t} href={listingPath(t)} className="rounded-full border border-white/40 px-5 py-2 hover:bg-white/10">{POST_TYPES[t].plural}</Link>
          ))}
        </div>
      </section>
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
