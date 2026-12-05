"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/jobs", label: "Job Notifications" },
  { href: "/practice", label: "Practice" },
];

export default function HeaderNav() {
  const [open, setOpen] = useState(false);

  // Close the menu when Escape is pressed (links close it on click).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Desktop / tablet: inline links */}
      <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium md:flex lg:gap-2 lg:text-base">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="rounded-full px-4 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900">
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Phone: hamburger button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 rounded-lg p-2 hover:bg-slate-100 md:hidden"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-t border-slate-200 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg font-semibold text-slate-800 hover:bg-slate-100">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
