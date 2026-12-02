import Link from "next/link";
import { POST_TYPES, POST_TYPE_KEYS, listingPath } from "@/lib/postTypes";

const links = [
  ...POST_TYPE_KEYS.map((t) => ({ href: listingPath(t), label: POST_TYPES[t].plural })),
  { href: "/practice", label: "Practice" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white shadow">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2.5 sm:flex-nowrap sm:py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
          <span className="rounded-md bg-primary-600 px-1.5 py-0.5 text-white">bvX</span>
          <span>Prep</span>
        </Link>
        <nav aria-label="Main" className="-mx-1 flex w-full overflow-x-auto text-[13px] font-medium sm:mx-0 sm:w-auto sm:gap-1 sm:text-sm">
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
