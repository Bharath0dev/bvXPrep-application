import AdminFlash from "@/components/AdminFlash";
import { MIN_PASSWORD_LENGTH, requireAdmin } from "@/lib/auth";
import { changeOwnPassword } from "../users/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "My account", robots: { index: false } };

const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export default async function Account({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const me = await requireAdmin({ allowPasswordChange: true });
  const sp = await searchParams;
  return (
    <div className="max-w-md">
      <AdminFlash msg={sp.msg} err={sp.err} />
      <h1 className="mb-1 text-2xl font-bold">My account</h1>
      <p className="mb-4 text-sm text-slate-600">
        {me.name} · {me.email} · {me.role === "owner" ? "Owner" : "Admin"}
      </p>
      {me.must_change_password && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900">
          You are using a temporary password. Choose your own to continue.
        </p>
      )}
      <form action={changeOwnPassword} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold">Change password</h2>
        <input type="password" name="current" required autoComplete="current-password" placeholder="Current password" aria-label="Current password" className={field} />
        <input type="password" name="password" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password" placeholder="New password" aria-label="New password" className={field} />
        <input type="password" name="confirm" required minLength={MIN_PASSWORD_LENGTH} autoComplete="new-password" placeholder="Repeat new password" aria-label="Repeat new password" className={field} />
        <p className="text-xs text-slate-600">At least {MIN_PASSWORD_LENGTH} characters. Your other sessions will be signed out.</p>
        <button className="rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white">Change password</button>
      </form>
    </div>
  );
}
