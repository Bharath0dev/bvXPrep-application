import { unstable_cache } from "next/cache";
import type { PoolClient } from "pg";
import { CACHE_TAGS } from "./cacheTags";
import { pool } from "./db";
import type { PostType } from "./postTypes";
import { CLOSING_SOON_DAYS, type EmploymentType, type JobDetails, type JobStatus, type PublishStatus, daysBetween, todayIST } from "./jobMeta";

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
  status: PublishStatus;
  publish_at: string | null;
  correction_note: string | null;
  corrected_at: string | null;
  recruitment_id: number | null;
  created_at: string;
  updated_at: string;
};

export type JobInput = Omit<Job, "id" | "created_at" | "updated_at" | "slug" | "corrected_at"> & { slug?: string };

export type NotificationUpdate = { id: number; kind: "correction" | "deadline"; note: string; created_at: string };

export type Recruitment = { id: number; slug: string; name: string; organization: string; created_at: string };

export type HistoryEntry = {
  id: number;
  at: string;
  actor: string;
  action: "created" | "updated";
  changes: Record<string, { from: unknown; to: unknown }>;
};

// Visible on the public site: published (and past its schedule) or cancelled (kept visible with a notice).
const PUBLIC_SQL = "status IN ('published', 'cancelled') AND (publish_at IS NULL OR publish_at <= now())";
const LIVE_SQL = "status = 'published' AND (publish_at IS NULL OR publish_at <= now())";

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
  /** Admin list filter; only applies with includeDrafts. */
  publishState?: PublishStatus | "scheduled";
  limit?: number;
  offset?: number;
  excludeStates?: string[];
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
  if (!f.includeDrafts) where.push(PUBLIC_SQL);
  else if (f.publishState === "scheduled") where.push("status = 'published' AND publish_at > now()");
  else if (f.publishState === "published") where.push(LIVE_SQL);
  else if (f.publishState) add("status = ?", f.publishState);
  if (f.postType) add("post_type = ?", f.postType);
  if (f.type) add("scope = ?", f.type);
  if (f.state) add("state = ?", f.state);
  if (f.excludeStates?.length) add("(state IS NULL OR state <> ALL(?::text[]))", f.excludeStates);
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

async function listJobsRaw(f: JobFilters = {}): Promise<Job[]> {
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

async function countJobsRaw(f: JobFilters = {}): Promise<number> {
  const { clause, params } = buildWhere(f);
  const { rows } = await pool.query<{ n: string }>(`SELECT COUNT(*) AS n FROM jobs ${clause}`, params);
  return Number(rows[0].n);
}

async function getJobBySlugRaw(slug: string, includeDrafts = false) {
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs WHERE slug = $1 ${includeDrafts ? "" : `AND ${PUBLIC_SQL}`}`,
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
  "notification_date", "exam_date", "last_verified_at", "details", "status", "publish_at", "correction_note", "corrected_at", "recruitment_id",
] as const;

type Row = JobInput & { corrected_at: string | null };

// Stamp corrected_at when the correction note is added or changed.
function withCorrection(input: JobInput, old: Job | null): Row {
  const note = input.correction_note;
  const corrected_at = !note ? null : note !== old?.correction_note ? new Date().toISOString() : (old?.corrected_at ?? new Date().toISOString());
  return { ...input, corrected_at };
}

const stable = (v: unknown): string =>
  JSON.stringify(v ?? null, (_, x) =>
    x && typeof x === "object" && !Array.isArray(x)
      ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b)))
      : x,
  );
const norm = (c: string, v: unknown) =>
  (c === "publish_at" || c === "corrected_at") && v ? String(new Date(v as string).getTime()) : stable(v);

function diff(old: Job, next: Row): HistoryEntry["changes"] {
  const changes: HistoryEntry["changes"] = {};
  for (const c of COLS) if (norm(c, old[c]) !== norm(c, next[c])) changes[c] = { from: old[c] ?? null, to: next[c] ?? null };
  return changes;
}

async function inTx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const out = await fn(client);
    await client.query("COMMIT");
    return out;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

export async function createJob(input: JobInput, actor: string) {
  const base = slugify(input.title) || "job";
  const slug = `${base}-${Date.now().toString(36)}`;
  const row = withCorrection(input, null);
  return inTx(async (c) => {
    const { rows } = await c.query<Job>(
      `INSERT INTO jobs (slug, ${COLS.join(",")}) VALUES ($1, ${COLS.map((_, i) => `$${i + 2}`).join(",")})
       RETURNING *`,
      [slug, ...COLS.map((k) => row[k])],
    );
    await c.query("INSERT INTO job_history (job_id, actor, action) VALUES ($1, $2, 'created')", [rows[0].id, actor]);
    if (row.correction_note)
      await c.query("INSERT INTO notification_updates (job_id, kind, note) VALUES ($1, 'correction', $2)", [rows[0].id, row.correction_note]);
    return rows[0];
  });
}

/** Updates a post and records what changed. Returns false when nothing changed. */
export async function updateJob(id: number, input: JobInput, actor: string) {
  return inTx(async (c) => {
    const { rows } = await c.query<Job>("SELECT * FROM jobs WHERE id = $1 FOR UPDATE", [id]);
    if (!rows[0]) return false;
    const old = rows[0];
    const row = withCorrection(input, old);
    const changes = diff(old, row);
    if (Object.keys(changes).length === 0) return false;
    await c.query(
      `UPDATE jobs SET ${COLS.map((k, i) => `${k} = $${i + 2}`).join(",")}, updated_at = now() WHERE id = $1`,
      [id, ...COLS.map((k) => row[k])],
    );
    // Public log: a new correction note, or a changed last date on a post that is already live.
    const updates: { kind: NotificationUpdate["kind"]; note: string }[] = [];
    if (row.correction_note && row.correction_note !== old.correction_note) updates.push({ kind: "correction", note: row.correction_note });
    if (old.status === "published" && old.last_date && row.last_date && old.last_date !== row.last_date)
      updates.push({ kind: "deadline", note: `Last date changed from ${formatDate(old.last_date)} to ${formatDate(row.last_date)}.` });
    for (const u of updates)
      await c.query("INSERT INTO notification_updates (job_id, kind, note) VALUES ($1, $2, $3)", [id, u.kind, u.note]);
    if (changes.recruitment_id) {
      const names = await c.query<{ id: number; name: string }>("SELECT id, name FROM recruitments WHERE id = ANY($1::int[])", [
        [changes.recruitment_id.from, changes.recruitment_id.to].filter((x) => x != null),
      ]);
      const nm = (v: unknown) => names.rows.find((r) => r.id === v)?.name ?? null;
      changes.recruitment = { from: nm(changes.recruitment_id.from), to: nm(changes.recruitment_id.to) };
      delete changes.recruitment_id;
    }
    await c.query("INSERT INTO job_history (job_id, actor, action, changes) VALUES ($1, $2, 'updated', $3)", [id, actor, JSON.stringify(changes)]);
    return true;
  });
}

export async function listHistory(jobId: number): Promise<HistoryEntry[]> {
  const { rows } = await pool.query<HistoryEntry>(
    "SELECT id, at, actor, action, changes FROM job_history WHERE job_id = $1 ORDER BY at DESC, id DESC LIMIT 50",
    [jobId],
  );
  return rows;
}

export type AdminStats = {
  published: number; pending: number; draft: number; scheduled: number; cancelled: number;
  closing_soon: number; needs_verification: number;
};

export async function adminStats(): Promise<AdminStats> {
  const { rows } = await pool.query<Record<keyof AdminStats, string>>(
    `SELECT
       count(*) FILTER (WHERE ${LIVE_SQL}) AS published,
       count(*) FILTER (WHERE status = 'pending') AS pending,
       count(*) FILTER (WHERE status = 'draft') AS draft,
       count(*) FILTER (WHERE status = 'published' AND publish_at > now()) AS scheduled,
       count(*) FILTER (WHERE status = 'cancelled') AS cancelled,
       count(*) FILTER (WHERE ${LIVE_SQL} AND post_type = 'job' AND last_date BETWEEN $1::date AND $1::date + ${CLOSING_SOON_DAYS}) AS closing_soon,
       count(*) FILTER (WHERE ${LIVE_SQL} AND post_type = 'job' AND last_verified_at IS NULL) AS needs_verification
     FROM jobs`,
    [todayIST()],
  );
  return Object.fromEntries(Object.entries(rows[0]).map(([k, v]) => [k, Number(v)])) as AdminStats;
}

/** Moves approved posts to published. Only pending posts that already carry a verification date qualify. */
export async function publishVerified(ids: number[], actor: string): Promise<{ published: number; skipped: number }> {
  let published = 0;
  for (const id of ids) {
    const job = await getJobById(id);
    if (job && job.status === "pending" && job.last_verified_at && (await updateJob(id, { ...job, status: "published" }, actor))) published++;
  }
  return { published, skipped: ids.length - published };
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

async function listDepartmentsRaw(postType?: PostType): Promise<string[]> {
  const { rows } = await pool.query<{ department: string }>(
    `SELECT DISTINCT department FROM jobs WHERE ${PUBLIC_SQL} AND department IS NOT NULL
     ${postType ? "AND post_type = $1" : ""} ORDER BY department`,
    postType ? [postType] : [],
  );
  return rows.map((r) => r.department);
}

// Posts from the same recruitment are shown in its timeline, so related ones come from elsewhere:
// same organisation first, then same category and type.
export type RelatedKey = Pick<Job, "id" | "organization" | "category" | "post_type" | "recruitment_id">;

async function listRelatedRaw(job: RelatedKey, limit: number): Promise<Job[]> {
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs WHERE ${PUBLIC_SQL} AND id <> $1
       AND (recruitment_id IS NULL OR recruitment_id IS DISTINCT FROM $6)
       AND (organization = $2 OR (category = $3 AND post_type = $4))
     ORDER BY (organization = $2) DESC, created_at DESC LIMIT $5`,
    [job.id, job.organization, job.category, job.post_type, limit, job.recruitment_id],
  );
  return rows;
}

function slugBase(s: string) {
  return slugify(s) || "recruitment";
}

/** Finds a recruitment by name (case-insensitive) or creates it. */
export async function findOrCreateRecruitment(name: string, organization: string): Promise<number> {
  const found = await pool.query<{ id: number }>("SELECT id FROM recruitments WHERE lower(name) = lower($1) LIMIT 1", [name]);
  if (found.rows[0]) return found.rows[0].id;
  const base = slugBase(name);
  for (const slug of [base, `${base}-${Date.now().toString(36)}`]) {
    const { rows } = await pool.query<{ id: number }>(
      "INSERT INTO recruitments (slug, name, organization) VALUES ($1, $2, $3) ON CONFLICT (slug) DO NOTHING RETURNING id",
      [slug, name, organization],
    );
    if (rows[0]) return rows[0].id;
  }
  throw new Error("Could not create recruitment");
}

async function getRecruitmentBySlugRaw(slug: string) {
  const { rows } = await pool.query<Recruitment>("SELECT * FROM recruitments WHERE slug = $1", [slug]);
  return rows[0] ?? null;
}

async function getRecruitmentByIdRaw(id: number) {
  const { rows } = await pool.query<Recruitment>("SELECT * FROM recruitments WHERE id = $1", [id]);
  return rows[0] ?? null;
}

/** Posts in a recruitment, oldest first. Public by default; the admin preview includes drafts. */
async function listRecruitmentPostsRaw(recruitmentId: number, includeDrafts = false): Promise<Job[]> {
  const { rows } = await pool.query<Job>(
    `SELECT * FROM jobs WHERE recruitment_id = $1 ${includeDrafts ? "" : `AND ${PUBLIC_SQL}`} ORDER BY created_at, id`,
    [recruitmentId],
  );
  return rows;
}

export type RecruitmentRow = Recruitment & { posts: number; live_posts: number };

export async function listRecruitments(): Promise<RecruitmentRow[]> {
  const { rows } = await pool.query<RecruitmentRow & { posts: string; live_posts: string }>(
    `SELECT r.*, count(j.id) AS posts, count(j.id) FILTER (WHERE ${PUBLIC_SQL.replace(/\b(status|publish_at)\b/g, "j.$1")}) AS live_posts
     FROM recruitments r LEFT JOIN jobs j ON j.recruitment_id = r.id
     GROUP BY r.id ORDER BY r.created_at DESC`,
  );
  return rows.map((r) => ({ ...r, posts: Number(r.posts), live_posts: Number(r.live_posts) }));
}

export async function renameRecruitment(id: number, name: string, organization: string) {
  await pool.query("UPDATE recruitments SET name = $2, organization = $3 WHERE id = $1", [id, name, organization]);
}

/** Posts stay; they just lose their link. */
export async function deleteRecruitment(id: number) {
  await pool.query("DELETE FROM recruitments WHERE id = $1", [id]);
}

async function listUpdatesRaw(jobId: number): Promise<NotificationUpdate[]> {
  const { rows } = await pool.query<NotificationUpdate>(
    "SELECT id, kind, note, created_at FROM notification_updates WHERE job_id = $1 ORDER BY created_at DESC, id DESC",
    [jobId],
  );
  return rows;
}

export function formatDate(d: string | null) {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}


// ---------------------------------------------------------------------------------------------------------
// Cached public reads. Each lives for at most a minute (so scheduled posts and day-to-day status changes show
// up promptly) and is expired at once by the admin actions through refreshPublic(). Admin screens (drafts) and
// free-text searches skip the cache. Not-found results are never cached, so random URLs cannot fill it.
// ---------------------------------------------------------------------------------------------------------
const TTL = 60;
const jobsCache = <A extends unknown[], R>(fn: (...args: A) => Promise<R>, key: string) =>
  unstable_cache(fn, [`jobs:${key}`], { tags: [CACHE_TAGS.jobs], revalidate: TTL });

const MISS = "cache-miss";
const isMiss = (e: unknown) => e instanceof Error && e.message === MISS;

const listJobsCached = jobsCache(listJobsRaw, "list");
const countJobsCached = jobsCache(countJobsRaw, "count");
const departmentsCached = jobsCache(listDepartmentsRaw, "departments");
const relatedCached = jobsCache(listRelatedRaw, "related");
const updatesCached = jobsCache(listUpdatesRaw, "updates");
const recruitmentByIdCached = jobsCache(getRecruitmentByIdRaw, "recruitment-by-id");
const recruitmentPostsCached = jobsCache(listRecruitmentPostsRaw, "recruitment-posts");
const jobBySlugCached = jobsCache(async (slug: string) => {
  const job = await getJobBySlugRaw(slug);
  if (!job) throw new Error(MISS);
  return job;
}, "job-by-slug");
const recruitmentBySlugCached = jobsCache(async (slug: string) => {
  const r = await getRecruitmentBySlugRaw(slug);
  if (!r) throw new Error(MISS);
  return r;
}, "recruitment-by-slug");

export const listJobs = (f: JobFilters = {}): Promise<Job[]> =>
  f.includeDrafts || f.q ? listJobsRaw(f) : listJobsCached(f);

export const countJobs = (f: JobFilters = {}): Promise<number> =>
  f.includeDrafts || f.q ? countJobsRaw(f) : countJobsCached(f);

export async function getJobBySlug(slug: string, includeDrafts = false): Promise<Job | null> {
  if (includeDrafts) return getJobBySlugRaw(slug, true);
  try {
    return await jobBySlugCached(slug);
  } catch (e) {
    if (isMiss(e)) return null;
    throw e;
  }
}

export async function getRecruitmentBySlug(slug: string): Promise<Recruitment | null> {
  try {
    return await recruitmentBySlugCached(slug);
  } catch (e) {
    if (isMiss(e)) return null;
    throw e;
  }
}

export const getRecruitmentById = (id: number): Promise<Recruitment | null> => recruitmentByIdCached(id);
export const listRecruitmentPosts = (recruitmentId: number, includeDrafts = false): Promise<Job[]> =>
  includeDrafts ? listRecruitmentPostsRaw(recruitmentId, true) : recruitmentPostsCached(recruitmentId, false);
export const listUpdates = (jobId: number): Promise<NotificationUpdate[]> => updatesCached(jobId);
export const listDepartments = (postType?: PostType): Promise<string[]> => departmentsCached(postType);
export const listRelated = (job: RelatedKey, limit = 4): Promise<Job[]> =>
  relatedCached(
    { id: job.id, organization: job.organization, category: job.category, post_type: job.post_type, recruitment_id: job.recruitment_id },
    limit,
  );
