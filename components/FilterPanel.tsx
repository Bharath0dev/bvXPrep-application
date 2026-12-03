"use client";

import { useState } from "react";

// On phones the extra filters sit behind a toggle so results stay near the top.
// From the sm breakpoint up they are always shown inside the parent's grid.
export default function FilterPanel({ activeCount, children }: { activeCount: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(activeCount > 0);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-left font-semibold shadow-sm sm:hidden"
      >
        <span>Filters{activeCount > 0 ? ` (${activeCount})` : ""}</span>
        <span aria-hidden>{open ? "▲" : "▼"}</span>
      </button>
      <div className={`${open ? "grid" : "hidden"} gap-2 sm:contents`}>{children}</div>
    </>
  );
}
