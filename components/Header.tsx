import Link from "next/link";

const links = [
  { href: "/jobs", label: "Job Notifications" },
  { href: "/practice", label: "Practice" },
];


export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white shadow">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
          <span className="rounded-md bg-primary-600 px-1.5 py-0.5 text-white">bvX</span>
          <span>Prep</span>
        </Link>
        <nav className="flex text-[13px] font-medium sm:gap-1 sm:text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-slate-200 hover:bg-white/10 hover:text-white sm:px-3"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
