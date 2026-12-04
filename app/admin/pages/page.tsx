import Link from "next/link";
import AdminFlash from "@/components/AdminFlash";
import { requireAdmin } from "@/lib/auth";
import { listPages } from "@/lib/pages";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pages", robots: { index: false } };

export default async function AdminPages({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const pages = await listPages();
  return (
    <>
      <AdminFlash msg={sp.msg} err={sp.err} />
      <h1 className="mb-1 text-2xl font-bold">Pages</h1>
      <p className="mb-4 max-w-2xl text-sm text-slate-600">
        Edit the text of the static pages without changing code. Until a page is edited it shows the built-in text.
      </p>
      <ul className="space-y-3">
        {pages.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <Link href={`/admin/pages/${p.slug}/edit`} className="font-semibold hover:underline">{p.title.replace("{{SITE_NAME}}", "the site")}</Link>
              <div className="text-xs text-slate-600">
                /{p.slug} · {p.custom ? `Edited${p.updatedBy ? ` by ${p.updatedBy}` : ""} on ${p.updated}` : "Built-in text"}
              </div>
            </div>
            <div className="flex gap-3 text-sm font-semibold">
              <Link href={`/${p.slug}`} target="_blank" className="text-slate-600 hover:underline">View page</Link>
              <Link href={`/admin/pages/${p.slug}/edit`} className="text-primary-700">Edit</Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
