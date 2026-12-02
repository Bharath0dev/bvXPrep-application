import { pool } from "./db";
import type { PostType } from "./postTypes";
import { CLOSING_SOON_DAYS, type EmploymentType, type JobDetails, type JobStatus, daysBetween, todayIST } from "./jobMeta";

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
  department: string | null;
  employment_type: EmploymentType;
  education_levels: string[];
  notification_no: string | null;
  notification_date: string | null;
  exam_date: string | null;
  last_verified_at: string | null;
  details: JobDetails;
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
  department?: string;
  education?: string;
  employmentType?: string;
  status?: JobStatus;
  sort?: "latest" | "deadline";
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
  if (f.department) add("department = ?", f.department);
  if (f.education) add("? = ANY(education_levels)", f.education);
  if (f.employmentType) add("employment_type = ?", f.employmentType);
  if (f.status) {
    params.push(todayIST());
    const t = `$${params.length}::date`;
    where.push(
      {
        upcoming: `start_date > ${t}`,
        open: `(start_date IS NULL OR start_date <= ${t}) AND last_date > ${t} + ${CLOSING_SOON_DAYS}`,
        "closing-soon": `(start_date IS NULL OR start_date <= ${t}) AND last_date BETWEEN ${t} AND ${t} + ${CLOSING_SOON_DAYS}`,
        closed: `last_date < ${t} AND (start_date IS NULL OR start_date <= ${t})`,
      }[f.status],
    );
  }
  if (f.q) {
    params.push(`%${f.q}%`);
    where.push(`(title ILIKE $${params.length} OR organization ILIKE $${params.length})`);
  }
  return { clause: where.length ? "WHERE " + where.join(" AND ") : "", params };
}

export async function listJobs(f: JobFilters = {}): Promise<Job[]> {
  const { clause, params } = buildWhere(f);
  params.push(f.limit ?? 100, f.offset ?? 0);
  const limitIdx = params.length - 1;
  // Deadline sort: open deadlines first (soonest first), then undated and closed ones.
  let order = "created_at DESC";
  if (f.sort === "deadline") {
    params.push(todayIST());
    order = `(last_date IS NULL OR last_date < $${params.length}::date), last_date ASC, created_at DESC`;
  }
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs ${clause} ORDER BY ${order} LIMIT $${limitIdx} OFFSET $${limitIdx + 1}`,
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
  "official_link", "notification_link", "department", "employment_type", "education_levels", "notification_no",
  "notification_date", "exam_date", "last_verified_at", "details", "published",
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
  return last ? daysBetween(todayIST(), last) : null;
}

export async function listDepartments(postType?: PostType): Promise<string[]> {
  const { rows } = await pool.query<{ department: string }>(
    `SELECT DISTINCT department FROM jobs WHERE published = TRUE AND department IS NOT NULL
     ${postType ? "AND post_type = $1" : ""} ORDER BY department`,
    postType ? [postType] : [],
  );
  return rows.map((r) => r.department);
}

// Same organisation first, then same category and type, until recruitments link posts explicitly.
export async function listRelated(job: Job, limit = 4): Promise<Job[]> {
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs WHERE published = TRUE AND id <> $1
       AND (organization = $2 OR (category = $3 AND post_type = $4))
     ORDER BY (organization = $2) DESC, created_at DESC LIMIT $5`,
    [job.id, job.organization, job.category, job.post_type, limit],
  );
  return rows;
}

export function formatDate(d: string | null) {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}
