"use server";

import { redirect } from "next/navigation";
import { refreshPublic } from "@/lib/cacheTags";
import { requireAdmin } from "@/lib/auth";
import { type OptionKind, type Result, addOption, deleteOption, moveOption, renameOption } from "@/lib/options";

const KINDS: OptionKind[] = ["category", "state", "education"];

function done(kind: OptionKind, r: Result): never {
  refreshPublic("options", "jobs"); // renames update posts too
  const q = r.ok ? `msg=${encodeURIComponent(r.message)}` : `err=${encodeURIComponent(r.error)}`;
  redirect(`/admin/lists?${q}#${kind}`);
}

export async function addListItem(kind: OptionKind, formData: FormData) {
  await requireAdmin();
  if (!KINDS.includes(kind)) return;
  done(kind, await addOption(kind, String(formData.get("value") ?? "")));
}

export async function renameListItem(kind: OptionKind, id: number, formData: FormData) {
  await requireAdmin();
  if (!KINDS.includes(kind)) return;
  done(kind, await renameOption(kind, id, String(formData.get("value") ?? "")));
}

export async function deleteListItem(kind: OptionKind, id: number) {
  await requireAdmin();
  if (!KINDS.includes(kind)) return;
  done(kind, await deleteOption(kind, id));
}

export async function moveListItem(kind: OptionKind, id: number, dir: "up" | "down") {
  await requireAdmin();
  if (!KINDS.includes(kind)) return;
  await moveOption(kind, id, dir);
  refreshPublic("options");
  redirect(`/admin/lists#${kind}`);
}
