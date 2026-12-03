import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { logout } from "./actions";

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAdmin();
  return (
    <div>
      {authed && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
          <Link href="/admin" className="font-semibold">Admin</Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/admin/recruitments" className="hover:underline">Recruitments</Link>
            <Link href="/admin/new" className="hover:underline">+ New post</Link>
            <form action={logout}><button className="hover:underline">Log out</button></form>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
