"use client";

import { useActionState, useState } from "react";
import { CATEGORIES, STATES } from "@/lib/constants";
import type { Job } from "@/lib/jobs";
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

export default function JobForm({ job, action }: { job?: Job; action: Action }) {
  const [error, formAction, pending] = useActionState(action, null);
  const [postType, setPostType] = useState<PostType>(job?.post_type ?? "job");
  const [scope, setScope] = useState(job?.scope ?? "all-india");
  return (
    <form action={formAction} className="space-y-4">
      <Field label="Post type">
        <select name="post_type" value={postType} onChange={(e) => setPostType(e.target.value as PostType)} className={input}>
          {POST_TYPE_KEYS.map((k) => <option key={k} value={k}>{POST_TYPES[k].label}</option>)}
        </select>
      </Field>
      <Field label="Title *"><input name="title" required defaultValue={job?.title} className={input} /></Field>
      <Field label="Organisation *"><input name="organization" required defaultValue={job?.organization} className={input} /></Field>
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
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        )}
        <Field label="Category">
          <select name="category" defaultValue={job?.category ?? "Other"} className={input}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
      </div>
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
      <Field label="Key points (one per line)">
        <textarea name="key_points" rows={4} defaultValue={job?.key_points.join("\n")} className={input} />
      </Field>
      <Field label="How to apply (one step per line)">
        <textarea name="how_to_apply" rows={4} defaultValue={job?.how_to_apply ?? ""} className={input} />
      </Field>
      <Field label={postType === "job" ? "Official apply link" : "Official link"}><input type="url" name="official_link" defaultValue={job?.official_link ?? ""} className={input} /></Field>
      <Field label="Notification PDF link"><input type="url" name="notification_link" defaultValue={job?.notification_link ?? ""} className={input} /></Field>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="published" defaultChecked={job?.published ?? true} className="h-4 w-4" />
        <span>Published (visible on the site)</span>
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={pending} className="rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
