import type { MetadataRoute } from "next";
import { listJobs } from "@/lib/jobs";
import { SITE_URL } from "@/lib/constants";
import { POST_TYPE_KEYS, SCOPES, detailPath, listingPath } from "@/lib/postTypes";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = await listJobs({ limit: 5000 });
  const listings = POST_TYPE_KEYS.flatMap((t) => SCOPES.map((s) => listingPath(t, s.key)));
  const pages = ["", ...listings, "/practice", "/about", "/contact", "/privacy", "/disclaimer"].map((p) => ({ url: SITE_URL + p }));
  return [...pages, ...jobs.map((j) => ({ url: SITE_URL + detailPath(j), lastModified: j.updated_at }))];
}
