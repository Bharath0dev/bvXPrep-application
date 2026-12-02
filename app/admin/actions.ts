"use server";

import { redirect } from "next/navigation";
import { checkLogin, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { POST_TYPE_KEYS, type PostType } from "@/lib/postTypes";
import { EDUCATION_LEVELS, EMPLOYMENT_TYPES, type EmploymentType, type JobDetails, parsePairs } from "@/lib/jobMeta";
import { createJob, deleteJob, deleteJobs, getJobById, type JobInput, updateJob } from "@/lib/jobs";

export type LoginState = { error: string; email: string } | null;

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  if (!checkLogin(email, String(formData.get("password") ?? ""))) return { error: "Wrong email or password", email };
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim() || null;

function parse(f: FormData): JobInput | string {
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
  return {
    employment_type,
    education_levels: f.getAll("education_levels").map(String).filter((e) => (EDUCATION_LEVELS as readonly string[]).includes(e)),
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
    published: f.get("published") === "on",
  };
}

export async function saveJob(id: number | null, _: string | null, formData: FormData) {
  await requireAdmin();
  const data = parse(formData);
  if (typeof data === "string") return data;
  if (id) await updateJob(id, data);
  else await createJob(data);
  redirect("/admin");
}

export async function removeJob(id: number) {
  await requireAdmin();
  await deleteJob(id);
  redirect("/admin");
}

export async function bulkDelete(formData: FormData) {
  await requireAdmin();
  const ids = formData.getAll("ids").map(Number).filter(Number.isInteger);
  await deleteJobs(ids);
  redirect("/admin");
}

export async function togglePublished(id: number) {
  await requireAdmin();
  const job = await getJobById(id);
  if (job) await updateJob(id, { ...job, published: !job.published });
  redirect("/admin");
}
