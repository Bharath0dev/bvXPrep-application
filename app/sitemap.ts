import type { MetadataRoute } from "next";
import { listJobs, listRecruitments } from "@/lib/jobs";
import { SITE_URL } from "@/lib/constants";
import { POST_TYPE_KEYS, SCOPES, detailPath, listingPath } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [jobs, recruitments] = await Promise.all([listJobs({ limit: 5000 }), listRecruitments()]);
  const listings = POST_TYPE_KEYS.flatMap((t) => SCOPES.map((s) => listingPath(t, s.key)));
  const pages = ["", ...listings, "/practice", "/about", "/how-we-verify", "/contact", "/privacy", "/terms", "/disclaimer"].map((p) => ({ url: SITE_URL + p }));
  return [
    ...pages,
    ...recruitments.filter((r) => r.live_posts > 0).map((r) => ({ url: `${SITE_URL}/recruitment/${r.slug}` })),
    ...jobs.map((j) => ({ url: SITE_URL + detailPath(j), lastModified: j.updated_at })),
  ];
}
