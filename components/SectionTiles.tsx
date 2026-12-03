import Link from "next/link";
import { POST_TYPES, POST_TYPE_KEYS, listingPath, type PostType } from "@/lib/postTypes";

const ICONS: Record<PostType, React.ReactNode> = {
  // briefcase
  job: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  // ticket / hall pass
  "admit-card": <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-1.4 1.8-2 3-2s2.4.6 3 2M15 10h3M15 14h3" /></>,
  // check badge
  result: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></>,
  // key
  "answer-key": <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>,
};

const TONES: Record<PostType, string> = {
  job: "bg-blue-100 text-blue-700",
  "admit-card": "bg-amber-100 text-amber-700",
  result: "bg-green-100 text-green-700",
  "answer-key": "bg-purple-100 text-purple-700",
};

export default function SectionTiles({ counts }: { counts: Record<PostType, number> }) {
  return (
    <nav aria-label="Sections" className="mb-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {POST_TYPE_KEYS.map((t) => (
        <Link
          key={t}
          href={listingPath(t)}
          className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-500 hover:shadow-lg sm:p-5"
        >
          <span className={`grid h-11 w-11 place-items-center rounded-xl sm:h-12 sm:w-12 ${TONES[t]}`}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {ICONS[t]}
            </svg>
          </span>
          <span>
            <span className="block text-base font-bold leading-tight text-slate-900 sm:text-lg">{POST_TYPES[t].plural}</span>
            <span className="block text-sm text-slate-600">{counts[t]} {counts[t] === 1 ? "post" : "posts"}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
