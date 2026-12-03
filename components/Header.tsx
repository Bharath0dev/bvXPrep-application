import Link from "next/link";
import HeaderNav from "./HeaderNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white shadow">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
          <span className="rounded-md bg-primary-600 px-1.5 py-0.5 text-white">bvX</span>
          <span>Prep</span>
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
