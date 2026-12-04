import { requireAdmin } from "@/lib/auth";
import { listAdmins } from "@/lib/admins";
import { formatDateTimeIST } from "@/lib/jobMeta";
import AdminFlash from "@/components/AdminFlash";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth";
import { addAdmin, resetAdminPassword, toggleAdminActive } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admins", robots: { index: false } };

const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm";

export default async function AdminUsers({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const me = await requireAdmin({ owner: true });
  const sp = await searchParams;
  const admins = await listAdmins();
  return (
    <>
      <AdminFlash msg={sp.msg} err={sp.err} />
      <h1 className="mb-1 text-2xl font-bold">Admins ({admins.length})</h1>
      <p className="mb-4 max-w-2xl text-sm text-slate-600">
        Everyone listed here can create, edit and publish posts, and edit lists and pages. Only owners manage admins.
        New and reset passwords are temporary: the admin must choose their own at the next sign-in.
      </p>

      <ul className="mb-8 space-y-3">
        {admins.map((a) => (
          <li key={a.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold">{a.name}</span>
                {a.id === me.id && <span className="ml-2 text-xs text-slate-500">(you)</span>}
                <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-semibold ${a.role === "owner" ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-700"}`}>
                  {a.role === "owner" ? "Owner" : "Admin"}
                </span>
                {!a.active && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">Deactivated</span>}
                {a.must_change_password && a.active && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Temporary password</span>}
                <div className="text-sm text-slate-600">{a.email}</div>
                <div className="text-xs text-slate-500">
                  {a.last_login_at ? `Last sign-in ${formatDateTimeIST(a.last_login_at)} IST` : "Never signed in"}
                </div>
              </div>
              {a.role !== "owner" && (
                <form action={toggleAdminActive.bind(null, a.id, !a.active)}>
                  <button className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${a.active ? "text-red-600 hover:underline" : "text-green-700 hover:underline"}`}>
                    {a.active ? "Deactivate" : "Reactivate"}
                  </button>
                </form>
              )}
            </div>
            {a.id !== me.id && (
              <form action={resetAdminPassword.bind(null, a.id)} className="mt-3 flex flex-wrap gap-2">
                <input
                  type="password" name="password" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password"
                  placeholder="New temporary password" aria-label={`New temporary password for ${a.name}`} className={`${field} max-w-xs`}
                />
                <button className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-slate-50">Reset password</button>
              </form>
            )}
          </li>
        ))}
      </ul>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <h2 className="mb-3 text-lg font-bold">Add an admin</h2>
        <form action={addAdmin} className="grid gap-3 sm:grid-cols-3">
          <input name="name" required placeholder="Name" aria-label="Name" className={field} />
          <input type="email" name="email" required placeholder="Email" aria-label="Email" autoComplete="off" className={field} />
          <input
            type="password" name="password" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password"
            placeholder="Temporary password" aria-label="Temporary password" className={field}
          />
          <button className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white sm:col-span-3 sm:w-fit">Add admin</button>
        </form>
        <p className="mt-2 text-xs text-slate-600">
          At least {MIN_PASSWORD_LENGTH} characters. Share it with them privately; they will be asked to change it.
        </p>
      </section>
    </>
  );
}
