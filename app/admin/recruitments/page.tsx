import Link from "next/link";
import { removeRecruitment, saveRecruitment } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { listRecruitments } from "@/lib/jobs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Recruitments", robots: { index: false } };

const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm";

export default async function AdminRecruitments() {
  await requireAdmin();
  const rows = await listRecruitments();
  return (
    <>
      <h1 className="mb-1 text-2xl font-bold">Recruitments ({rows.length})</h1>
      <p className="mb-4 max-w-2xl text-sm text-slate-600">
        A recruitment groups a job with its admit card, answer key and result. Link posts from the post edit form.
        Deleting a recruitment only unlinks its posts.
      </p>
      {rows.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-6 text-slate-600">No recruitments yet.</p>}
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <form action={saveRecruitment.bind(null, r.id)} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto]">
              <input name="name" defaultValue={r.name} required aria-label="Name" className={field} />
              <input name="organization" defaultValue={r.organization} required aria-label="Organisation" className={field} />
              <button className="rounded-lg bg-primary-600 px-4 py-1.5 text-sm font-semibold text-white">Rename</button>
              <button
                formAction={removeRecruitment.bind(null, r.id)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-600 hover:underline"
              >
                Delete
              </button>
            </form>
            <p className="mt-2 text-xs text-slate-600">
              {r.posts} post{r.posts === 1 ? "" : "s"} ({r.live_posts} public)
              {r.live_posts > 0 && <> · <Link href={`/recruitment/${r.slug}`} className="font-semibold text-primary-700 hover:underline">View public page</Link></>}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
