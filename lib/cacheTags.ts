import { updateTag } from "next/cache";

// Public database reads are cached under these tags (see the wrappers at the end of lib/jobs.ts, lib/options.ts
// and lib/pages.ts). Server Actions that change data expire the matching tag so visitors see it straight away.
export const CACHE_TAGS = { jobs: "jobs", options: "options", pages: "pages" } as const;

/** Expire cached public data. Only callable from a Server Action. */
export function refreshPublic(...tags: (keyof typeof CACHE_TAGS)[]) {
  for (const t of tags) updateTag(CACHE_TAGS[t]);
}
