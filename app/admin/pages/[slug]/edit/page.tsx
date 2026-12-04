import Link from "next/link";
import { notFound } from "next/navigation";
import PageEditor from "@/components/PageEditor";
import { pageVars } from "@/components/StaticPage";
import { requireAdmin } from "@/lib/auth";
import { isPageSlug } from "@/lib/defaultPages";
import { loadPage } from "@/lib/pages";
import { resetPageAction, savePageAction } from "../../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit page", robots: { index: false } };

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  if (!isPageSlug(slug)) notFound();
  const page = await loadPage(slug);
  return (
    <>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-bold">Edit page: /{slug}</h1>
        <Link href="/admin/pages" className="text-sm font-semibold text-primary-700 hover:underline">← All pages</Link>
      </div>
      <PageEditor
        initial={{ title: page.title, description: page.description, body: page.body }}
        action={savePageAction.bind(null, slug)}
        resetAction={resetPageAction.bind(null, slug)}
        custom={page.custom}
        vars={pageVars}
      />
    </>
  );
}
