import { unstable_cache } from "next/cache";
import { CACHE_TAGS } from "./cacheTags";
import { CATEGORIES, STATES } from "./constants";
import { pool } from "./db";
import { EDUCATION_LEVELS } from "./jobMeta";
import { FEATURED_STATES } from "./postTypes";

export type OptionKind = "category" | "state" | "education";

export const OPTION_KINDS: { kind: OptionKind; title: string; hint: string }[] = [
  { kind: "category", title: "Categories", hint: "Shown in the post form and the Category filter." },
  { kind: "state", title: "States", hint: "Shown in the post form (for state posts) and the State filter." },
  { kind: "education", title: "Education levels", hint: "Shown as checkboxes in the post form and in the Qualification filter." },
];

// Used until a list is first customised, and as a fallback if the table is unavailable.
const DEFAULTS: Record<OptionKind, readonly string[]> = { category: CATEGORIES, state: STATES, education: EDUCATION_LEVELS };

// Code refers to these values directly (default category, the Telangana and Andhra Pradesh pages), so they cannot be renamed or removed.
export const PROTECTED: Record<OptionKind, readonly string[]> = { category: ["Other"], state: [...FEATURED_STATES], education: [] };

export type Options = { categories: string[]; states: string[]; education: string[] };

// Cached for an hour and expired whenever an admin edits a list. It throws if the database is unavailable, so a
// failure is never cached; getOptions then falls back to the built-in defaults for that request only.
const fetchOptions = unstable_cache(
  async () => {
    const by: Record<OptionKind, string[]> = { category: [], state: [], education: [] };
    const { rows } = await pool.query<{ kind: OptionKind; value: string }>("SELECT kind, value FROM site_options ORDER BY position, id");
    for (const r of rows) by[r.kind].push(r.value);
    return by;
  },
  ["site-options"],
  { tags: [CACHE_TAGS.options], revalidate: 3600 },
);

export async function getOptions(): Promise<Options> {
  let by: Record<OptionKind, string[]> = { category: [], state: [], education: [] };
  try {
    by = await fetchOptions();
  } catch {
    // table not created yet or database unavailable: use the defaults
  }
  const pick = (k: OptionKind) => (by[k].length ? by[k] : [...DEFAULTS[k]]);
  return { categories: pick("category"), states: pick("state"), education: pick("education") };
}

export type OptionRow = { id: number; value: string; position: number; used: number; locked: boolean };

// How many posts use each value (posts only; recruitments do not use these lists).
const USAGE_SQL: Record<OptionKind, string> = {
  category: "SELECT category AS v, count(*) AS n FROM jobs GROUP BY 1",
  state: "SELECT state AS v, count(*) AS n FROM jobs WHERE state IS NOT NULL GROUP BY 1",
  education: "SELECT e AS v, count(*) AS n FROM jobs, unnest(education_levels) AS e GROUP BY 1",
};

async function usage(kind: OptionKind): Promise<Map<string, number>> {
  const { rows } = await pool.query<{ v: string; n: string }>(USAGE_SQL[kind]);
  return new Map(rows.map((r) => [r.v, Number(r.n)]));
}

async function seedIfEmpty(kind: OptionKind) {
  await pool.query(
    `INSERT INTO site_options (kind, value, position)
     SELECT $1, v, ord FROM unnest($2::text[]) WITH ORDINALITY AS t(v, ord)
     WHERE NOT EXISTS (SELECT 1 FROM site_options WHERE kind = $1)
     ON CONFLICT DO NOTHING`,
    [kind, [...DEFAULTS[kind]]],
  );
}

export async function listOptionRows(kind: OptionKind): Promise<OptionRow[]> {
  await seedIfEmpty(kind);
  const [{ rows }, used] = await Promise.all([
    pool.query<{ id: number; value: string; position: number }>("SELECT id, value, position FROM site_options WHERE kind = $1 ORDER BY position, id", [kind]),
    usage(kind),
  ]);
  return rows.map((r) => ({ ...r, used: used.get(r.value) ?? 0, locked: PROTECTED[kind].includes(r.value) }));
}

const clean = (v: string) => v.trim().replace(/\s+/g, " ");

function invalid(value: string): string | null {
  if (!value) return "Enter a value";
  if (value.length > 60) return "Keep it under 60 characters";
  return null;
}

export type Result = { ok: true; message: string } | { ok: false; error: string };

export async function addOption(kind: OptionKind, raw: string): Promise<Result> {
  const value = clean(raw);
  const bad = invalid(value);
  if (bad) return { ok: false, error: bad };
  await seedIfEmpty(kind);
  const dup = await pool.query("SELECT 1 FROM site_options WHERE kind = $1 AND lower(value) = lower($2)", [kind, value]);
  if (dup.rowCount) return { ok: false, error: `"${value}" is already in the list` };
  await pool.query(
    "INSERT INTO site_options (kind, value, position) VALUES ($1, $2, COALESCE((SELECT max(position) FROM site_options WHERE kind = $1), 0) + 1)",
    [kind, value],
  );
  return { ok: true, message: `Added "${value}"` };
}

export async function renameOption(kind: OptionKind, id: number, raw: string): Promise<Result> {
  const value = clean(raw);
  const bad = invalid(value);
  if (bad) return { ok: false, error: bad };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const cur = await client.query<{ value: string }>("SELECT value FROM site_options WHERE id = $1 AND kind = $2 FOR UPDATE", [id, kind]);
    const old = cur.rows[0]?.value;
    if (!old) { await client.query("ROLLBACK"); return { ok: false, error: "Not found" }; }
    if (old === value) { await client.query("ROLLBACK"); return { ok: true, message: "No change" }; }
    if (PROTECTED[kind].includes(old)) { await client.query("ROLLBACK"); return { ok: false, error: `"${old}" is used by the site itself and cannot be renamed` }; }
    const dup = await client.query("SELECT 1 FROM site_options WHERE kind = $1 AND lower(value) = lower($2) AND id <> $3", [kind, value, id]);
    if (dup.rowCount) { await client.query("ROLLBACK"); return { ok: false, error: `"${value}" is already in the list` }; }
    await client.query("UPDATE site_options SET value = $2 WHERE id = $1", [id, value]);
    // Keep existing posts in step with the new name.
    if (kind === "category") await client.query("UPDATE jobs SET category = $2 WHERE category = $1", [old, value]);
    if (kind === "state") await client.query("UPDATE jobs SET state = $2 WHERE state = $1", [old, value]);
    if (kind === "education") await client.query("UPDATE jobs SET education_levels = array_replace(education_levels, $1, $2) WHERE $1 = ANY(education_levels)", [old, value]);
    await client.query("COMMIT");
    return { ok: true, message: `Renamed "${old}" to "${value}" (existing posts updated)` };
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

export async function deleteOption(kind: OptionKind, id: number): Promise<Result> {
  const cur = await pool.query<{ value: string }>("SELECT value FROM site_options WHERE id = $1 AND kind = $2", [id, kind]);
  const value = cur.rows[0]?.value;
  if (!value) return { ok: false, error: "Not found" };
  if (PROTECTED[kind].includes(value)) return { ok: false, error: `"${value}" is used by the site itself and cannot be removed` };
  const n = (await usage(kind)).get(value) ?? 0;
  if (n > 0) return { ok: false, error: `"${value}" is used by ${n} post${n === 1 ? "" : "s"}. Rename it, or move those posts first.` };
  await pool.query("DELETE FROM site_options WHERE id = $1", [id]);
  return { ok: true, message: `Removed "${value}"` };
}

export async function moveOption(kind: OptionKind, id: number, dir: "up" | "down") {
  const { rows } = await pool.query<{ id: number }>("SELECT id FROM site_options WHERE kind = $1 ORDER BY position, id", [kind]);
  const ids = rows.map((r) => r.id);
  const i = ids.indexOf(id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  await pool.query(
    "UPDATE site_options o SET position = t.ord FROM unnest($1::int[]) WITH ORDINALITY AS t(id, ord) WHERE o.id = t.id",
    [ids],
  );
}
