import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-md space-y-1">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Always verify details on the official website.</p>
          <p className="text-xs text-slate-400">
            An independent website, not affiliated with any government body or recruiting organisation.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/how-we-verify" className="hover:text-white">How we verify</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
        </nav>
      </div>
    </footer>
  );
}
