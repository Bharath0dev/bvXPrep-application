"use server";

import { redirect } from "next/navigation";
import {
  LOCK_MINUTES, countAdmins, createAdmin, getAdminForLogin, recordFailedLogin, recordSuccessfulLogin,
} from "@/lib/admins";
import {
  burnPasswordCheck, createSession, destroySession, hashPassword, matchesBootstrapLogin, requireAdmin, verifyPassword,
} from "@/lib/auth";
import { refreshPublic } from "@/lib/cacheTags";
import { getOptions } from "@/lib/options";
import { POST_TYPE_KEYS, type PostType } from "@/lib/postTypes";
import {
  EMPLOYMENT_TYPES, PUBLISH_STATUSES, type EmploymentType, type JobDetails, type PublishStatus,
  fromISTInput, parsePairs,
} from "@/lib/jobMeta";
import {
  createJob, deleteJob, deleteJobs, deleteRecruitment, findOrCreateRecruitment, getJobById, type JobInput,
  publishVerified, renameRecruitment, updateJob,
} from "@/lib/jobs";

export type LoginState = { error: string; email: string } | null;

const WRONG_LOGIN = "Wrong email or password";

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fail = (error: string): LoginState => ({ error, email });
  if (!email || !password) return fail("Enter your email and password");

  let user: { id: number; session_version: number };
  if ((await countAdmins()) === 0) {
    // First run: the credentials in the environment create the owner account.
    if (!matchesBootstrapLogin(email, password)) return fail(WRONG_LOGIN);
    const owner = await createAdmin({
      email: email.toLowerCase(), name: "Owner", passwordHash: await hashPassword(password), role: "owner", mustChange: false,
    });
    if (!owner) return fail(WRONG_LOGIN);
    user = owner;
  } else {
    const row = await getAdminForLogin(email);
    if (!row) {
      await burnPasswordCheck();
      return fail(WRONG_LOGIN);
    }
    if (row.locked_until && new Date(row.locked_until) > new Date()) {
      const mins = Math.ceil((new Date(row.locked_until).getTime() - Date.now()) / 60000);
      return fail(`Too many failed attempts. Try again in ${mins} minute${mins === 1 ? "" : "s"}`);
    }
    if (!(await verifyPassword(password, row.password_hash))) {
      const { locked } = await recordFailedLogin(row.id);
      return fail(locked ? `Too many failed attempts. Try again in ${LOCK_MINUTES} minutes` : WRONG_LOGIN);
    }
    if (!row.active) return fail(WRONG_LOGIN);
    user = row;
  }
  await recordSuccessfulLogin(user.id);
  await createSession(user);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim() || null;

function parse(f: FormData, education: string[]): JobInput | string {
  const title = str(f, "title");
  const organization = str(f, "organization");
  const summary = str(f, "summary");
  if (!title || !organization || !summary) return "Title, organisation and summary are required";
  const scope = f.get("scope") === "state" ? "state" : "all-india";
  const state = scope === "state" ? str(f, "state") : null;
  if (scope === "state" && !state) return "Select a state";
  const pt = String(f.get("post_type"));
  const post_type: PostType = (POST_TYPE_KEYS as string[]).includes(pt) ? (pt as PostType) : "job";
  const et = String(f.get("employment_type"));
  const employment_type: EmploymentType = et in EMPLOYMENT_TYPES ? (et as EmploymentType) : "regular";
  const lines = (k: string) => String(f.get(k) ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  const details: JobDetails = {};
  const vacancy_breakdown = parsePairs(String(f.get("vacancy_breakdown") ?? ""));
  const fee_breakdown = parsePairs(String(f.get("fee_breakdown") ?? ""));
  const extra_dates = parsePairs(String(f.get("extra_dates") ?? ""));
  const selection = lines("selection");
  if (vacancy_breakdown.length) details.vacancy_breakdown = vacancy_breakdown;
  if (fee_breakdown.length) details.fee_breakdown = fee_breakdown;
  if (extra_dates.length) details.extra_dates = extra_dates;
  if (selection.length) details.selection = selection;
  const st = String(f.get("status"));
  const status: PublishStatus = (PUBLISH_STATUSES as readonly string[]).includes(st) ? (st as PublishStatus) : "draft";
  const publish_at = status === "published" ? fromISTInput(String(f.get("publish_at") ?? "")) : null;
  const rid = Number(f.get("recruitment_id"));
  return {
    recruitment_id: Number.isInteger(rid) && rid > 0 ? rid : null,
    status,
    publish_at,
    correction_note: str(f, "correction_note"),
    employment_type,
    education_levels: f.getAll("education_levels").map(String).filter((e) => education.includes(e)),
    department: str(f, "department"),
    notification_no: str(f, "notification_no"),
    notification_date: str(f, "notification_date"),
    exam_date: str(f, "exam_date"),
    last_verified_at: str(f, "last_verified_at"),
    details,
    post_type, title, organization, summary, scope, state,
    category: str(f, "category") ?? "Other",
    qualification: str(f, "qualification"),
    vacancies: str(f, "vacancies"),
    salary: str(f, "salary"),
    age_limit: str(f, "age_limit"),
    fee: str(f, "fee"),
    start_date: str(f, "start_date"),
    last_date: str(f, "last_date"),
    key_points: String(f.get("key_points") ?? "").split("\n").map((s) => s.trim()).filter(Boolean),
    how_to_apply: str(f, "how_to_apply"),
    official_link: str(f, "official_link"),
    notification_link: str(f, "notification_link"),
  };
}

export async function saveJob(id: number | null, _: string | null, formData: FormData) {
  const admin = await requireAdmin();
  const data = parse(formData, (await getOptions()).education);
  if (typeof data === "string") return data;
  // A typed name links to an existing recruitment of that name, or creates a new one.
  const newName = str(formData, "recruitment_new");
  if (newName) data.recruitment_id = await findOrCreateRecruitment(newName, data.organization);
  if (id) await updateJob(id, data, admin.email);
  else await createJob(data, admin.email);
  refreshPublic("jobs");
  redirect("/admin");
}

export async function removeJob(id: number) {
  await requireAdmin();
  await deleteJob(id);
  refreshPublic("jobs");
  redirect("/admin?msg=" + encodeURIComponent("Deleted 1 post"));
}

export async function bulkDelete(formData: FormData) {
  await requireAdmin();
  const ids = formData.getAll("ids").map(Number).filter(Number.isInteger);
  await deleteJobs(ids);
  refreshPublic("jobs");
  redirect("/admin?msg=" + encodeURIComponent(`Deleted ${ids.length} post${ids.length === 1 ? "" : "s"}`));
}

// Quick status moves from the list (submit for review, approve, unpublish, cancel).
export async function setStatus(id: number, status: PublishStatus) {
  const admin = await requireAdmin();
  if (!(PUBLISH_STATUSES as readonly string[]).includes(status)) return;
  const job = await getJobById(id);
  if (job) {
    // Publishing from a quick action goes live now; a schedule is set in the edit form.
    await updateJob(id, { ...job, status, publish_at: status === "published" ? null : job.publish_at }, admin.email);
  }
  refreshPublic("jobs");
  redirect("/admin");
}

// Bulk approval is limited to pending posts that were individually verified (have a "last verified" date).
export async function bulkPublish(formData: FormData) {
  const admin = await requireAdmin();
  const ids = formData.getAll("ids").map(Number).filter(Number.isInteger);
  const { published, skipped } = await publishVerified(ids, admin.email);
  refreshPublic("jobs");
  const msg = `Published ${published}.` + (skipped ? ` Skipped ${skipped} that are not pending or have no verification date.` : "");
  redirect("/admin?msg=" + encodeURIComponent(msg));
}

export async function saveRecruitment(id: number, formData: FormData) {
  await requireAdmin();
  const name = str(formData, "name");
  const organization = str(formData, "organization");
  if (name && organization) await renameRecruitment(id, name, organization);
  refreshPublic("jobs");
  redirect("/admin/recruitments");
}

export async function removeRecruitment(id: number) {
  await requireAdmin();
  await deleteRecruitment(id);
  refreshPublic("jobs");
  redirect("/admin/recruitments");
}
