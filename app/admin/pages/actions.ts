"use server";

import { redirect } from "next/navigation";
import { refreshPublic } from "@/lib/cacheTags";
import { requireAdmin } from "@/lib/auth";
import { isPageSlug } from "@/lib/defaultPages";
import { resetPage, savePage } from "@/lib/pages";

const MAX_BODY = 50_000;

export async function savePageAction(slug: string, _: string | null, formData: FormData): Promise<string | null> {
  const admin = await requireAdmin();
  if (!isPageSlug(slug)) return "Unknown page";
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const body = String(formData.get("body") ?? "").replace(/\r\n/g, "\n").trim();
  if (!title) return "Enter a title";
  if (!body) return "The page text cannot be empty. Use “Restore built-in text” to start over.";
  if (body.length > MAX_BODY) return `The text is too long (limit ${MAX_BODY.toLocaleString()} characters)`;
  await savePage(slug, { title, description, body }, admin.email);
  refreshPublic("pages");
  redirect(`/admin/pages?msg=${encodeURIComponent("Page saved")}`);
}

export async function resetPageAction(slug: string) {
  await requireAdmin();
  if (!isPageSlug(slug)) return;
  await resetPage(slug);
  refreshPublic("pages");
  redirect(`/admin/pages?msg=${encodeURIComponent("Restored the built-in text")}`);
}
