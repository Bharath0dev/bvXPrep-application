"use client";

import { useActionState, useState } from "react";
import type { Job, Recruitment } from "@/lib/jobs";
import type { Options } from "@/lib/options";
import { EMPLOYMENT_TYPES, PUBLISH_LABELS, PUBLISH_STATUSES, type PublishStatus, formatPairs, toISTInput } from "@/lib/jobMeta";
import { POST_TYPES, POST_TYPE_KEYS, type PostType } from "@/lib/postTypes";

type Action = (prev: string | null, fd: FormData) => Promise<string | null>;

const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function JobForm({ job, action, options, recruitments = [] }: { job?: Job; action: Action; options: Options; recruitments?: Recruitment[] }) {
  const [error, formAction, pending] = useActionState(action, null);
  const [postType, setPostType] = useState<PostType>(job?.post_type ?? "job");
  const [status, setStatus] = useState<PublishStatus>(job?.status ?? "draft");
  const [org, setOrg] = useState(job?.organization ?? "");
  const [scope, setScope] = useState(job?.scope ?? "all-india");
  return (
    <form action={formAction} className="max-w-4xl space-y-4">
      <Field label="Post type">
        <select name="post_type" value={postType} onChange={(e) => setPostType(e.target.value as PostType)} className={input}>
          {POST_TYPE_KEYS.map((k) => <option key={k} value={k}>{POST_TYPES[k].label}</option>)}
        </select>
      </Field>
      <Field label="Title *"><input name="title" required defaultValue={job?.title} className={input} /></Field>
      <Field label="Organisation *"><input name="organization" required value={org} onChange={(e) => setOrg(e.target.value)} className={input} /></Field>
      <fieldset className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
        <legend className="px-1 text-sm font-bold text-slate-700">Recruitment (links this post with its job, admit card, key and result)</legend>
        <Field label="Existing recruitment">
          <select name="recruitment_id" defaultValue={job?.recruitment_id ?? ""} className={input}>
            <option value="">None</option>
            {[...recruitments]
              .sort((a, b) => Number(b.organization === org) - Number(a.organization === org))
              .map((r) => <option key={r.id} value={r.id}>{r.name} ({r.organization})</option>)}
          </select>
        </Field>
        <Field label="Or create / link by name">
          <input name="recruitment_new" placeholder="e.g. SSC CGL 2026" className={input} />
        </Field>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Type">
          <select name="scope" value={scope} onChange={(e) => setScope(e.target.value as "all-india" | "state")} className={input}>
            <option value="all-india">All India</option>
            <option value="state">State</option>
          </select>
        </Field>
        {scope === "state" && (
          <Field label="State *">
            <select name="state" defaultValue={job?.state ?? "Telangana"} className={input}>
              {options.states.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        )}
        <Field label="Category">
          <select name="category" defaultValue={job?.category ?? "Other"} className={input}>
            {options.categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
      </div>
      {postType === "job" && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Department / post group"><input name="department" defaultValue={job?.department ?? ""} className={input} /></Field>
            <Field label="Notification / advt. no."><input name="notification_no" defaultValue={job?.notification_no ?? ""} className={input} /></Field>
            <Field label="Employment type">
              <select name="employment_type" defaultValue={job?.employment_type ?? "regular"} className={input}>
                {Object.entries(EMPLOYMENT_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
          </div>
          <fieldset>
            <legend className="mb-1 text-sm font-medium text-slate-700">Education levels accepted</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {options.education.map((e) => (
                <label key={e} className="flex items-center gap-1.5">
                  <input type="checkbox" name="education_levels" value={e} defaultChecked={job?.education_levels.includes(e)} className="h-4 w-4" />
                  {e}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}
      <Field label="Short summary * (2–3 lines)">
        <textarea name="summary" required rows={3} defaultValue={job?.summary} className={input} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Vacancies"><input name="vacancies" defaultValue={job?.vacancies ?? ""} className={input} /></Field>
        <Field label="Qualification"><input name="qualification" defaultValue={job?.qualification ?? ""} className={input} /></Field>
        <Field label="Salary"><input name="salary" defaultValue={job?.salary ?? ""} className={input} /></Field>
        <Field label="Age limit"><input name="age_limit" defaultValue={job?.age_limit ?? ""} className={input} /></Field>
        <Field label="Application fee"><input name="fee" defaultValue={job?.fee ?? ""} className={input} /></Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start date"><input type="date" name="start_date" defaultValue={job?.start_date ?? ""} className={input} /></Field>
          <Field label={POST_TYPES[postType].dateLabel}><input type="date" name="last_date" defaultValue={job?.last_date ?? ""} className={input} /></Field>
        </div>
      </div>
      {postType === "job" && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Notification date"><input type="date" name="notification_date" defaultValue={job?.notification_date ?? ""} className={input} /></Field>
            <Field label="Exam date"><input type="date" name="exam_date" defaultValue={job?.exam_date ?? ""} className={input} /></Field>
            <Field label="Last verified on"><input type="date" name="last_verified_at" defaultValue={job?.last_verified_at ?? ""} className={input} /></Field>
          </div>
          <Field label="Other dates (one per line, “Label: date”)">
            <textarea name="extra_dates" rows={3} defaultValue={formatPairs(job?.details?.extra_dates)} placeholder="Fee payment last date: 25 Jan 2027" className={input} />
          </Field>
          <Field label="Vacancy breakdown (one per line, “Post or category: count”)">
            <textarea name="vacancy_breakdown" rows={3} defaultValue={formatPairs(job?.details?.vacancy_breakdown)} placeholder="General: 500" className={input} />
          </Field>
          <Field label="Fee breakdown (one per line, “Category: amount”)">
            <textarea name="fee_breakdown" rows={3} defaultValue={formatPairs(job?.details?.fee_breakdown)} placeholder="SC/ST/Women: Nil" className={input} />
          </Field>
          <Field label="Selection process (one stage per line)">
            <textarea name="selection" rows={3} defaultValue={job?.details?.selection?.join("\n")} className={input} />
          </Field>
        </>
      )}
      <Field label="Key points (one per line)">
        <textarea name="key_points" rows={4} defaultValue={job?.key_points.join("\n")} className={input} />
      </Field>
      <Field label="How to apply (one step per line)">
        <textarea name="how_to_apply" rows={4} defaultValue={job?.how_to_apply ?? ""} className={input} />
      </Field>
      <Field label={postType === "job" ? "Official apply link" : "Official link"}><input type="url" name="official_link" defaultValue={job?.official_link ?? ""} className={input} /></Field>
      <Field label="Notification PDF link"><input type="url" name="notification_link" defaultValue={job?.notification_link ?? ""} className={input} /></Field>
      <fieldset className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <legend className="px-1 text-sm font-bold text-slate-700">Publishing</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Status">
            <select name="status" value={status} onChange={(e) => setStatus(e.target.value as PublishStatus)} className={input}>
              {PUBLISH_STATUSES.map((k) => <option key={k} value={k}>{PUBLISH_LABELS[k]}</option>)}
            </select>
          </Field>
          {status === "published" && (
            <Field label="Go live at (IST). Leave blank to publish immediately">
              <input type="datetime-local" name="publish_at" defaultValue={toISTInput(job?.publish_at ?? null)} className={input} />
            </Field>
          )}
        </div>
        <p className="text-xs text-slate-600">
          Draft and Pending review are hidden from visitors. Cancelled posts stay visible with a cancellation notice.
          {job && " Use Preview to check the page before publishing."}
        </p>
        <Field label="Correction / cancellation note (shown publicly on the page)">
          <textarea name="correction_note" rows={2} defaultValue={job?.correction_note ?? ""} placeholder="e.g. Last date extended to 30 Dec 2026" className={input} />
        </Field>
      </fieldset>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={pending} className="rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
