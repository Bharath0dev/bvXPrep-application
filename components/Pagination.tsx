import Link from "next/link";

export default function Pagination({
  page, totalPages, params, basePath,
}: { page: number; totalPages: number; basePath: string; params: Record<string, string | undefined> }) {
  if (totalPages <= 1) return null;
  const href = (p: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const nums = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
  );
  const base = "rounded-lg px-3.5 py-2 text-sm font-semibold ring-1 ring-slate-200";
  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && <Link href={href(page - 1)} className={`${base} bg-white hover:bg-primary-50`}>← Prev</Link>}
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - nums[i - 1] > 1 && <span className="text-slate-400">…</span>}
          <Link
            href={href(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${base} ${n === page ? "bg-primary-600 text-white ring-primary-600" : "bg-white hover:bg-primary-50"}`}
          >
            {n}
          </Link>
        </span>
      ))}
      {page < totalPages && <Link href={href(page + 1)} className={`${base} bg-white hover:bg-primary-50`}>Next →</Link>}
    </nav>
  );
}
