// Client-safe helpers (no database imports) shared by pages, forms and the admin.
export type PostType = "job" | "admit-card" | "result" | "answer-key";
// States that get their own pages. Every other state is grouped under "Other States" until it is promoted here.
export const FEATURED_STATES = ["Telangana", "Andhra Pradesh"] as const;

export type Scope = "all" | "all-india" | "telangana" | "andhra-pradesh" | "other-states";

export const POST_TYPES: Record<
  PostType,
  { label: string; plural: string; base: string; dateLabel: string; cta: string; blurb: string }
> = {
  job: {
    label: "Job", plural: "Jobs", base: "jobs", dateLabel: "Last date", cta: "Apply on official site",
    blurb: "Latest recruitment notifications with last dates, vacancies and official links.",
  },
  "admit-card": {
    label: "Admit Card", plural: "Admit Cards", base: "admit-cards", dateLabel: "Exam date", cta: "Download admit card",
    blurb: "Hall tickets and call letters for upcoming government exams.",
  },
  result: {
    label: "Result", plural: "Results", base: "results", dateLabel: "Result date", cta: "Check result",
    blurb: "Exam results, merit lists and cut-offs from official sources.",
  },
  "answer-key": {
    label: "Answer Key", plural: "Answer Keys", base: "answer-keys", dateLabel: "Release date", cta: "View answer key",
    blurb: "Official answer keys and objection windows for recent exams.",
  },
};

export const POST_TYPE_KEYS = Object.keys(POST_TYPES) as PostType[];

// Order in which a recruitment normally progresses (used for timelines).
export const STAGE_ORDER: PostType[] = ["job", "admit-card", "answer-key", "result"];

export const SCOPES: { key: Scope; label: string; state?: string }[] = [
  { key: "all", label: "All" },
  { key: "all-india", label: "All India" },
  { key: "telangana", label: "Telangana", state: "Telangana" },
  { key: "andhra-pradesh", label: "Andhra Pradesh", state: "Andhra Pradesh" },
  { key: "other-states", label: "Other States" },
];

/** The scope page that owns a state: Telangana and Andhra Pradesh have their own, any other state is "other-states". */
export function scopeForState(state: string): Scope {
  return SCOPES.find((s) => s.state === state)?.key ?? "other-states";
}

export function listingPath(t: PostType, scope: Scope = "all"): string {
  const base = POST_TYPES[t].base;
  return scope === "all" ? `/${base}` : `/${scope}-${base}`;
}

export function detailPath(j: { post_type: PostType; slug: string }): string {
  return `/${POST_TYPES[j.post_type].base}/${j.slug}`;
}

export function parseListingSlug(slug: string): { type: PostType; scope: Scope } | null {
  for (const type of POST_TYPE_KEYS)
    for (const { key } of SCOPES)
      if (listingPath(type, key) === `/${slug}`) return { type, scope: key };
  return null;
}

export function typeFromBase(base: string): PostType | null {
  return POST_TYPE_KEYS.find((t) => POST_TYPES[t].base === base) ?? null;
}

export function listingTitle(t: PostType, scope: Scope): string {
  const p = POST_TYPES[t].plural;
  const label = SCOPES.find((s) => s.key === scope)?.label ?? "";
  if (t === "job") return scope === "all" ? "Government Job Notifications" : `${label} Government Jobs`;
  return scope === "all" ? p : `${label} ${p}`;
}
