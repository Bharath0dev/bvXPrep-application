"use client";

import { useActionState, useState } from "react";
import { renderMarkdown } from "@/components/Markdown";

const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export default function PageEditor({
  initial, action, resetAction, custom, vars,
}: {
  initial: { title: string; description: string; body: string };
  action: (prev: string | null, fd: FormData) => Promise<string | null>;
  resetAction: () => Promise<void>;
  custom: boolean;
  vars: Record<string, string>;
}) {
  const [error, formAction, pending] = useActionState(action, null);
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [showPreview, setShowPreview] = useState(false);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={formAction} className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Title (the page heading)</span>
          <input name="title" required value={title} onChange={(e) => setTitle(e.target.value)} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Search description (about one sentence)</span>
          <input name="description" defaultValue={initial.description} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Page text</span>
          <textarea
            name="body" required rows={22} value={body} onChange={(e) => setBody(e.target.value)}
            className={`${input} font-mono text-sm`} spellCheck
          />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={pending} className="rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white disabled:opacity-60">
            {pending ? "Saving…" : "Save"}
          </button>
          <button type="button" onClick={() => setShowPreview((v) => !v)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold lg:hidden">
            {showPreview ? "Hide preview" : "Show preview"}
          </button>
          {custom && (
            <button
              type="submit" formAction={resetAction} formNoValidate
              onClick={(e) => { if (!confirm("Discard your edits and go back to the built-in text for this page?")) e.preventDefault(); }}
              className="ml-auto text-sm font-semibold text-red-600 hover:underline"
            >
              Restore built-in text
            </button>
          )}
        </div>
        <details className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          <summary className="cursor-pointer font-semibold">Formatting help</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li><code>## Heading</code> for a section heading, <code>### Heading</code> for a smaller one</li>
            <li>A blank line starts a new paragraph</li>
            <li><code>- item</code> for a bullet list, <code>1. item</code> for a numbered list</li>
            <li><code>**bold**</code> and <code>*italic*</code></li>
            <li><code>[link text](https://example.com)</code>, or <code>[About](/about)</code> for a page on this site</li>
            <li><code>{"{{SITE_NAME}}"}</code> and <code>{"{{CONTACT_EMAIL}}"}</code> fill in the site name and contact email</li>
          </ul>
        </details>
      </form>
      <div className={showPreview ? "block" : "hidden lg:block"}>
        <p className="mb-2 text-sm font-semibold text-slate-500">Preview</p>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="mb-4 text-2xl font-extrabold">{title.replace(/\{\{\s*([A-Z_]+)\s*\}\}/g, (w, n: string) => vars[n] ?? w)}</h1>
          <div className="space-y-4 text-slate-700 [&_a]:text-primary-700 [&_a]:underline [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-bold [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
            {renderMarkdown(body, vars)}
          </div>
        </div>
      </div>
    </div>
  );
}
