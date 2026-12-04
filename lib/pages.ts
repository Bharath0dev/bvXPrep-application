import { unstable_cache } from "next/cache";
import { CACHE_TAGS } from "./cacheTags";
import { pool } from "./db";
import { DEFAULT_PAGES, PAGE_SLUGS, type PageSlug } from "./defaultPages";
import { istDate } from "./jobMeta";

export type PageContent = {
  slug: PageSlug;
  title: string;
  description: string;
  body: string;
  showDate: boolean;
  updated: string; // YYYY-MM-DD
  updatedBy: string | null;
  custom: boolean;
};

type Row = { slug: string; title: string; description: string | null; body: string; updated_at: string; updated_by: string | null };

function merge(slug: PageSlug, row: Row | undefined): PageContent {
  const d = DEFAULT_PAGES[slug];
  if (!row) return { slug, title: d.title, description: d.description, body: d.body, showDate: d.showDate, updated: d.updated, updatedBy: null, custom: false };
  return {
    slug, title: row.title, description: row.description ?? "", body: row.body,
    showDate: d.showDate, updated: istDate(row.updated_at), updatedBy: row.updated_by, custom: true,
  };
}

// Cached for an hour and expired when an admin saves a page. A database failure is not cached.
const fetchRows = unstable_cache(
  async () => {
    const { rows } = await pool.query<Row>("SELECT slug, title, description, body, updated_at, updated_by FROM site_pages");
    return rows;
  },
  ["site-pages"],
  { tags: [CACHE_TAGS.pages], revalidate: 3600 },
);

async function rows(): Promise<Row[]> {
  try {
    return await fetchRows();
  } catch {
    return []; // table not created yet or database unavailable: built-in text
  }
}

export async function loadPage(slug: PageSlug): Promise<PageContent> {
  return merge(slug, (await rows()).find((r) => r.slug === slug));
}

export async function listPages(): Promise<PageContent[]> {
  const all = await rows();
  return PAGE_SLUGS.map((s) => merge(s, all.find((r) => r.slug === s)));
}

export async function savePage(slug: PageSlug, input: { title: string; description: string; body: string }, actor: string) {
  await pool.query(
    `INSERT INTO site_pages (slug, title, description, body, updated_by) VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (slug) DO UPDATE SET title = $2, description = $3, body = $4, updated_at = now(), updated_by = $5`,
    [slug, input.title, input.description || null, input.body, actor],
  );
}

/** Goes back to the built-in text. */
export async function resetPage(slug: PageSlug) {
  await pool.query("DELETE FROM site_pages WHERE slug = $1", [slug]);
}
