"use client";

import Link from "next/link";
import { useState } from "react";
import { bulkDelete, bulkPublish, removeJob, setStatus } from "@/app/admin/actions";
import type { PublishStatus } from "@/lib/jobMeta";

export type AdminRow = {
  id: number;
  href: string;
  title: string;
  organization: string;
  type: string;
  lastDate: string;
  status: PublishStatus;
  scheduledFor: string | null;
  verified: boolean;
  closed: boolean;
};

const BADGE: Record<PublishStatus, string> = {
  draft: "bg-slate-200 text-slate-700",
  pending: "bg-amber-100 text-amber-800",
  published: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};
const LABEL: Record<PublishStatus, string> = { draft: "Draft", pending: "Pending review", published: "Live", cancelled: "Cancelled" };

export default function AdminJobTable({ rows }: { rows: AdminRow[] }) {
  const [selected, setSelected] = useState<number[]>([]);
  const all = rows.length > 0 && selected.length === rows.length;
  const toggle = (id: number) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const btn = "rounded-lg px-4 py-1.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <form>
      <div className="mb-3 flex min-h-10 flex-wrap items-center gap-3">
        <span className="text-sm text-slate-600">{selected.length} selected</span>
        <button
          formAction={bulkPublish}
          disabled={selected.length === 0}
          title="Publishes selected posts that are pending review and have a verification date"
          className={`${btn} bg-green-600`}
        >
          Approve verified
        </button>
        <button
          formAction={bulkDelete}
          disabled={selected.length === 0}
          onClick={(e) => {
            if (!confirm(`Delete ${selected.length} post${selected.length === 1 ? "" : "s"}? This cannot be undone.`))
              e.preventDefault();
          }}
          className={`${btn} bg-red-600`}
        >
          Delete selected
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-slate-900 text-xs uppercase tracking-wide text-slate-200">
            <tr>
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox" aria-label="Select all" checked={all}
                  onChange={() => setSelected(all ? [] : rows.map((r) => r.id))}
                />
              </th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Last date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 && (
              <tr><td colSpan={6} className="p-6 text-slate-600">Nothing here.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className={`odd:bg-white even:bg-slate-50 ${selected.includes(r.id) ? "!bg-primary-50" : ""}`}>
                <td className="px-4 py-3">
                  <input
                    type="checkbox" name="ids" value={r.id} aria-label={`Select ${r.title}`}
                    checked={selected.includes(r.id)} onChange={() => toggle(r.id)}
                  />
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/${r.id}/preview`} className="font-semibold hover:underline">{r.title}</Link>
                  <div className="text-xs text-slate-600">{r.organization}</div>
                </td>
                <td className="px-4 py-3">{r.type}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  {r.lastDate}
                  {r.closed && <span className="ml-2 rounded bg-slate-200 px-1.5 text-xs font-semibold text-slate-600">Closed</span>}
                </td>
                <td className="px-4 py-3">
                  {r.scheduledFor ? (
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">Scheduled</span>
                  ) : (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${BADGE[r.status]}`}>{LABEL[r.status]}</span>
                  )}
                  {r.scheduledFor && <div className="mt-0.5 text-xs text-slate-600">{r.scheduledFor} IST</div>}
                  {r.status === "pending" && !r.verified && <div className="mt-0.5 text-xs text-slate-500">Not verified</div>}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <Link href={`/admin/${r.id}/edit`} className="font-semibold text-primary-700">Edit</Link>
                    <Link href={`/admin/${r.id}/preview`} className="text-slate-600 hover:underline">Preview</Link>
                    {r.status === "draft" && (
                      <button formAction={setStatus.bind(null, r.id, "pending")} className="text-slate-600 hover:underline">Submit for review</button>
                    )}
                    {(r.status === "draft" || r.status === "pending") && (
                      <button formAction={setStatus.bind(null, r.id, "published")} className="font-semibold text-green-700 hover:underline">Publish</button>
                    )}
                    {r.status === "published" && (
                      <button formAction={setStatus.bind(null, r.id, "draft")} className="text-slate-600 hover:underline">Unpublish</button>
                    )}
                    {r.status === "cancelled" && (
                      <button formAction={setStatus.bind(null, r.id, "published")} className="text-slate-600 hover:underline">Reinstate</button>
                    )}
                    <button
                      formAction={removeJob.bind(null, r.id)}
                      onClick={(e) => {
                        if (!confirm(`Delete "${r.title}"? This cannot be undone.`)) e.preventDefault();
                      }}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </form>
  );
}
