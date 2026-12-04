// Client-safe helpers (no database imports): education levels, employment types and deadline status.
export const EDUCATION_LEVELS = ["10th", "12th", "ITI", "Diploma", "Graduate", "Postgraduate"] as const;

export const EMPLOYMENT_TYPES = {
  regular: "Regular",
  apprenticeship: "Apprenticeship",
  contract: "Contract",
} as const;
export type EmploymentType = keyof typeof EMPLOYMENT_TYPES;

export type JobStatus = "upcoming" | "open" | "closing-soon" | "closed";

export const STATUS_LABELS: Record<JobStatus, string> = {
  upcoming: "Upcoming",
  open: "Open",
  "closing-soon": "Closing soon",
  closed: "Closed",
};

export const CLOSING_SOON_DAYS = 7;

// Dates are stored as plain YYYY-MM-DD; compare them in Indian time regardless of server timezone.
export function todayIST(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

// The Indian calendar date (YYYY-MM-DD) of a timestamp.
export const istDate = (iso: string): string => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to + "T00:00:00Z") - Date.parse(from + "T00:00:00Z")) / 86400000);
}

export function jobStatus(start: string | null, last: string | null): JobStatus | null {
  const today = todayIST();
  if (start && start > today) return "upcoming";
  if (!last) return null;
  const left = daysBetween(today, last);
  if (left < 0) return "closed";
  return left <= CLOSING_SOON_DAYS ? "closing-soon" : "open";
}

export type LabelValue = { label: string; value: string };

// "Label: value" per line, split on the first colon. Lines without a colon are dropped.
export function parsePairs(text: string): LabelValue[] {
  return text
    .split("\n")
    .map((l) => {
      const i = l.indexOf(":");
      return i > 0 ? { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() } : null;
    })
    .filter((p): p is LabelValue => !!p && !!p.label && !!p.value);
}

export const formatPairs = (p: LabelValue[] | undefined) => (p ?? []).map((x) => `${x.label}: ${x.value}`).join("\n");

export type JobDetails = {
  vacancy_breakdown?: LabelValue[];
  fee_breakdown?: LabelValue[];
  extra_dates?: LabelValue[];
  selection?: string[];
};

export const PUBLISH_STATUSES = ["draft", "pending", "published", "cancelled"] as const;
export type PublishStatus = (typeof PUBLISH_STATUSES)[number];

export const PUBLISH_LABELS: Record<PublishStatus, string> = {
  draft: "Draft",
  pending: "Pending review",
  published: "Published",
  cancelled: "Cancelled",
};

const IST_OFFSET_MS = 330 * 60 * 1000;

// <input type="datetime-local"> values are entered and shown in Indian time.
export function toISTInput(iso: string | null): string {
  return iso ? new Date(new Date(iso).getTime() + IST_OFFSET_MS).toISOString().slice(0, 16) : "";
}

export function fromISTInput(v: string): string | null {
  const d = v ? new Date(v + ":00+05:30") : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : null;
}

export function formatDateTimeIST(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit",
  });
}

// A published post whose publish_at is still in the future is "scheduled" and not yet public.
export const isScheduled = (status: PublishStatus, publishAt: string | null) =>
  status === "published" && !!publishAt && new Date(publishAt).getTime() > Date.now();

// Hostname of a link for source labels, e.g. "https://www.tgpsc.gov.in/x" -> "tgpsc.gov.in".
export function sourceHost(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export const isGovHost = (host: string) => /(^|\.)(gov\.in|nic\.in)$/.test(host);
