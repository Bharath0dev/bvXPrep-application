import { notFound, redirect } from "next/navigation";
import JobsListing, { type ListingSearchParams } from "@/components/JobsListing";
import { POST_TYPES, listingPath, listingTitle, parseListingSlug, scopeForState } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ section: string }>; searchParams: Promise<ListingSearchParams & { type?: string }> };

function keep(sp: ListingSearchParams) {
  const q = new URLSearchParams();
  if (sp.q) q.set("q", sp.q);
  if (sp.category) q.set("category", sp.category);
  for (const k of ["status", "education", "employment", "department", "sort", "page"] as const) if (sp[k]) q.set(k, sp[k]);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export async function generateMetadata({ params, searchParams }: Props) {
  const parsed = parseListingSlug((await params).section);
  if (!parsed) return {};
  const { state } = await searchParams;
  const title =
    (parsed.scope === "all" || parsed.scope === "other-states") && state ? `${state} ${POST_TYPES[parsed.type].plural}` : listingTitle(parsed.type, parsed.scope);
  return { title, description: POST_TYPES[parsed.type].blurb };
}

export default async function Listing({ params, searchParams }: Props) {
  const parsed = parseListingSlug((await params).section);
  if (!parsed) notFound();
  const sp = await searchParams;
  // Old query-style links (?type=all-india, ?state=Telangana) go to the dedicated pages. Telangana and Andhra
  // Pradesh have their own pages; a state filter on "All" or "Other States" stays as a filter.
  if (parsed.scope === "all") {
    if (sp.type === "all-india") redirect(listingPath(parsed.type, "all-india") + keep(sp));
    if (sp.state && scopeForState(sp.state) !== "other-states") redirect(listingPath(parsed.type, scopeForState(sp.state)) + keep(sp));
  }
  return <JobsListing postType={parsed.type} scope={parsed.scope} sp={sp} />;
}
