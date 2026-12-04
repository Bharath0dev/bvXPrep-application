import Link from "next/link";
import { getAdmin } from "@/lib/auth";
import { logout } from "./actions";

export const metadata = { title: "Admin", robots: { index: false } };

const link = "hover:underline";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const me = await getAdmin();
  return (
    <div>
      {me && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/admin" className="font-semibold">Admin</Link>
            {!me.must_change_password && (
              <>
                <Link href="/admin/recruitments" className={link}>Recruitments</Link>
                <Link href="/admin/lists" className={link}>Lists</Link>
                <Link href="/admin/pages" className={link}>Pages</Link>
                {me.role === "owner" && <Link href="/admin/users" className={link}>Admins</Link>}
                <Link href="/admin/new" className={link}>+ New post</Link>
              </>
            )}
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/admin/account" className={link}>{me.name}</Link>
            <form action={logout}><button className={link}>Log out</button></form>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
