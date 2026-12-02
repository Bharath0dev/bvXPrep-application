import { pool } from "./db";
import type { PostType } from "./postTypes";

export type Job = {
  id: number;
  slug: string;
  post_type: PostType;
  title: string;
  organization: string;
  scope: "all-india" | "state";
  state: string | null;
  category: string;
  qualification: string | null;
  vacancies: string | null;
  salary: string | null;
  age_limit: string | null;
  fee: string | null;
  start_date: string | null;
  last_date: string | null;
  summary: string;
  key_points: string[];
  how_to_apply: string | null;
  official_link: string | null;
  notification_link: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type JobInput = Omit<Job, "id" | "created_at" | "updated_at" | "slug"> & { slug?: string };

export type JobFilters = {
  postType?: PostType;
  type?: "all-india" | "state";
  state?: string;
  q?: string;
  category?: string;
  includeDrafts?: boolean;
  limit?: number;
  offset?: number;
  excludeState?: string;
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function buildWhere(f: JobFilters) {
  const where: string[] = [];
  const params: unknown[] = [];
  const add = (cond: string, v: unknown) => {
    params.push(v);
    where.push(cond.replace("?", `$${params.length}`));
  };
  if (!f.includeDrafts) where.push("published = TRUE");
  if (f.postType) add("post_type = ?", f.postType);
  if (f.type) add("scope = ?", f.type);
  if (f.state) add("state = ?", f.state);
  if (f.excludeState) add("state <> ?", f.excludeState);
  if (f.category) add("category = ?", f.category);
  if (f.q) {
    params.push(`%${f.q}%`);
    where.push(`(title ILIKE $${params.length} OR organization ILIKE $${params.length})`);
  }
  return { clause: where.length ? "WHERE " + where.join(" AND ") : "", params };
}

export async function listJobs(f: JobFilters = {}): Promise<Job[]> {
  const { clause, params } = buildWhere(f);
  params.push(f.limit ?? 100, f.offset ?? 0);
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs ${clause} ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );
  return rows;
}

export async function countJobs(f: JobFilters = {}): Promise<number> {
  const { clause, params } = buildWhere(f);
  const { rows } = await pool.query<{ n: string }>(`SELECT COUNT(*) AS n FROM jobs ${clause}`, params);
  return Number(rows[0].n);
}

export async function getJobBySlug(slug: string, includeDrafts = false) {
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs WHERE slug = $1 ${includeDrafts ? "" : "AND published = TRUE"}`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function getJobById(id: number) {
  const { rows } = await pool.query<Job>("SELECT * FROM jobs WHERE id = $1", [id]);
  return rows[0] ?? null;
}

const COLS = [
  "post_type", "title", "organization", "scope", "state", "category", "qualification", "vacancies", "salary",
  "age_limit", "fee", "start_date", "last_date", "summary", "key_points", "how_to_apply",
  "official_link", "notification_link", "published",
] as const;

export async function createJob(input: JobInput) {
  const base = slugify(input.title) || "job";
  const slug = `${base}-${Date.now().toString(36)}`;
  const vals = COLS.map((c) => input[c]);
  const { rows } = await pool.query<Job>(
    `INSERT INTO jobs (slug, ${COLS.join(",")}) VALUES ($1, ${COLS.map((_, i) => `$${i + 2}`).join(",")})
     RETURNING *`,
    [slug, ...vals],
  );
  return rows[0];
}

export async function updateJob(id: number, input: JobInput) {
  const vals = COLS.map((c) => input[c]);
  await pool.query(
    `UPDATE jobs SET ${COLS.map((c, i) => `${c} = $${i + 2}`).join(",")}, updated_at = now() WHERE id = $1`,
    [id, ...vals],
  );
}

export async function deleteJob(id: number) {
  await pool.query("DELETE FROM jobs WHERE id = $1", [id]);
}

export async function deleteJobs(ids: number[]) {
  if (ids.length) await pool.query("DELETE FROM jobs WHERE id = ANY($1::int[])", [ids]);
}

export function daysLeft(last: string | null): number | null {
  if (!last) return null;
  const end = new Date(last + "T23:59:59");
  return Math.ceil((end.getTime() - Date.now()) / 86400000);
}

export function formatDate(d: string | null) {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}
