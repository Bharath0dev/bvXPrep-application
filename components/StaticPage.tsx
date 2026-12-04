import Prose from "@/components/Prose";
import { fillPlaceholders, renderMarkdown } from "@/components/Markdown";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";
import type { PageSlug } from "@/lib/defaultPages";
import { loadPage } from "@/lib/pages";

export const pageVars = { SITE_NAME, CONTACT_EMAIL };

export async function pageMetadata(slug: PageSlug) {
  const p = await loadPage(slug);
  return {
    title: fillPlaceholders(p.title, pageVars),
    description: fillPlaceholders(p.description, pageVars),
    ...(slug === "how-we-verify" || slug === "terms" ? { alternates: { canonical: `/${slug}` } } : {}),
  };
}

export default async function StaticPage({ slug }: { slug: PageSlug }) {
  const p = await loadPage(slug);
  const date = new Date(p.updated + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <Prose title={fillPlaceholders(p.title, pageVars)}>
      {p.showDate && <p className="text-sm text-slate-600">Last updated: {date}</p>}
      {renderMarkdown(p.body, pageVars)}
    </Prose>
  );
}
