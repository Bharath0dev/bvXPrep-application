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
