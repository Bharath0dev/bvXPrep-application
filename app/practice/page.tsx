import Link from "next/link";

export const metadata = {
  title: "Practice",
  description: "Quick practice questions for government exams: arithmetic, reasoning, polity and more.",
};

const topics = [
  { name: "Arithmetic", note: "Percentages, ratio, time and work, profit and loss" },
  { name: "Reasoning", note: "Series, coding-decoding, puzzles, direction sense" },
  { name: "Polity", note: "Constitution, parliament, rights and duties" },
  { name: "More subjects", note: "General science, history, geography and others" },
];

export default function Practice() {
  return (
    <>
      <h1 className="text-3xl font-extrabold">Practice</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Short exercises, quizzes and puzzles to sharpen your preparation. No timers and no mock-test pressure,
        just practice.
      </p>
      <p className="mt-4 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800">
        Coming soon
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((t) => (
          <div key={t.name} className="rounded-2xl border border-slate-200 border-t-4 border-t-primary-500 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold">{t.name}</h2>
            <p className="text-sm text-slate-600">{t.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-slate-600">
        Meanwhile, see the latest <Link href="/jobs" className="font-semibold text-primary-700 hover:underline">job notifications</Link>.
      </p>
    </>
  );
}
