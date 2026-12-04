import AdminFlash from "@/components/AdminFlash";
import { requireAdmin } from "@/lib/auth";
import { OPTION_KINDS, listOptionRows } from "@/lib/options";
import { addListItem, deleteListItem, moveListItem, renameListItem } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Lists", robots: { index: false } };

const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm";
const small = "rounded px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30";

export default async function AdminLists({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const sections = await Promise.all(OPTION_KINDS.map(async (k) => ({ ...k, rows: await listOptionRows(k.kind) })));
  return (
    <>
      <AdminFlash msg={sp.msg} err={sp.err} />
      <h1 className="mb-1 text-2xl font-bold">Lists</h1>
      <p className="mb-6 max-w-2xl text-sm text-slate-600">
        These lists fill the dropdowns and checkboxes on the post form and the public filters. Renaming a value updates
        the posts that use it. A value used by posts cannot be removed. The order here is the order shown.
      </p>
      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.kind} id={s.kind}>
            <h2 className="text-xl font-bold">{s.title} ({s.rows.length})</h2>
            <p className="mb-3 text-sm text-slate-600">{s.hint}</p>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm">
              {s.rows.map((r, i) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2 px-3 py-2">
                  <form action={moveListItem.bind(null, s.kind, r.id, "up")}>
                    <button className={small} disabled={i === 0} aria-label={`Move ${r.value} up`}>▲</button>
                  </form>
                  <form action={moveListItem.bind(null, s.kind, r.id, "down")}>
                    <button className={small} disabled={i === s.rows.length - 1} aria-label={`Move ${r.value} down`}>▼</button>
                  </form>
                  {r.locked ? (
                    <span className="min-w-40 flex-1 px-1 text-sm font-medium">{r.value} <span className="text-xs font-normal text-slate-500">(built in)</span></span>
                  ) : (
                    <form action={renameListItem.bind(null, s.kind, r.id)} className="flex min-w-40 flex-1 gap-2">
                      <input name="value" defaultValue={r.value} required maxLength={60} aria-label={`Name of ${r.value}`} className={field} />
                      <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-50">Rename</button>
                    </form>
                  )}
                  <span className="w-20 text-right text-xs text-slate-500">{r.used} post{r.used === 1 ? "" : "s"}</span>
                  <form action={deleteListItem.bind(null, s.kind, r.id)}>
                    <button
                      disabled={r.locked || r.used > 0}
                      title={r.locked ? "Used by the site itself" : r.used > 0 ? "In use by posts" : "Remove"}
                      className="rounded px-2 py-1 text-sm font-semibold text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-30 disabled:no-underline"
                    >
                      Remove
                    </button>
                  </form>
                </li>
              ))}
            </ul>
            <form action={addListItem.bind(null, s.kind)} className="mt-3 flex max-w-md gap-2">
              <input name="value" required maxLength={60} placeholder={`Add to ${s.title.toLowerCase()}`} aria-label={`Add to ${s.title}`} className={field} />
              <button className="rounded-lg bg-primary-600 px-4 py-1.5 text-sm font-semibold text-white">Add</button>
            </form>
          </section>
        ))}
      </div>
    </>
  );
}
