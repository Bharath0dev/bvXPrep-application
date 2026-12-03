import Link from "next/link";
import type { Job } from "@/lib/jobs";
import JobCard from "./JobCard";

export default function JobSection({
  title, href, jobs,
}: { title: string; href: string; jobs: Job[] }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="border-l-4 border-primary-500 pl-3 text-2xl font-bold">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-primary-700 hover:underline">View all →</Link>
      </div>
      {jobs.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-600">
          No notifications yet. Check back soon.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {jobs.map((j) => <JobCard key={j.id} job={j} />)}
        </div>
      )}
    </section>
  );
}
