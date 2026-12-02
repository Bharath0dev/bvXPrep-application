import { PUBLISH_LABELS, formatDateTimeIST } from "@/lib/jobMeta";
import type { HistoryEntry } from "@/lib/jobs";

const LABELS: Record<string, string> = {
  post_type: "Post type", organization: "Organisation", scope: "Coverage", state: "State", age_limit: "Age limit",
  start_date: "Start date", last_date: "Last date", key_points: "Key points", how_to_apply: "How to apply",
  official_link: "Official link", notification_link: "Notification PDF", employment_type: "Employment type",
  education_levels: "Education levels", notification_no: "Notification no.", notification_date: "Notification date",
  exam_date: "Exam date", last_verified_at: "Last verified", publish_at: "Go live at", correction_note: "Correction note",
  corrected_at: "Corrected at", recruitment: "Recruitment",
};
const label = (k: string) => LABELS[k] ?? k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " ");

function show(field: string, v: unknown): string {
  if (v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) return "empty";
  if (field === "status") return PUBLISH_LABELS[v as keyof typeof PUBLISH_LABELS] ?? String(v);
  if (field === "publish_at" || field === "corrected_at") return formatDateTimeIST(String(v));
  const t = typeof v === "string" ? v : JSON.stringify(v);
  return t.length > 80 ? t.slice(0, 80) + "…" : t;
}

export default function JobHistory({ entries }: { entries: HistoryEntry[] }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-lg font-bold">History</h2>
      {entries.length === 0 ? (
        <p className="text-sm text-slate-600">No recorded changes yet.</p>
      ) : (
        <ol className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} className="rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-sm">
              <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">{e.action === "created" ? "Created" : "Updated"} by {e.actor}</span>
                <time dateTime={e.at}>{formatDateTimeIST(e.at)} IST</time>
              </div>
              {Object.keys(e.changes).length > 0 && (
                <ul className="mt-2 space-y-0.5">
                  {Object.entries(e.changes).map(([k, c]) => (
                    <li key={k}>
                      <b>{label(k)}:</b> <span className="text-slate-500">{show(k, c.from)}</span> → {show(k, c.to)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
