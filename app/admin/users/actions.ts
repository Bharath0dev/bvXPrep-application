"use server";

import { redirect } from "next/navigation";
import { createAdmin, getAdminById, getPasswordHash, setAdminActive, setAdminPassword } from "@/lib/admins";
import { createSession, hashPassword, passwordProblem, requireAdmin, verifyPassword } from "@/lib/auth";

const back = (path: string, kind: "msg" | "err", text: string): never =>
  redirect(`${path}?${kind}=${encodeURIComponent(text)}`);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function addAdmin(formData: FormData) {
  await requireAdmin({ owner: true });
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!name) back("/admin/users", "err", "Enter a name");
  if (!EMAIL.test(email)) back("/admin/users", "err", "Enter a valid email");
  const problem = passwordProblem(password, email);
  if (problem) back("/admin/users", "err", problem);
  const created = await createAdmin({ email, name, passwordHash: await hashPassword(password), role: "admin", mustChange: true });
  if (!created) back("/admin/users", "err", "An admin with that email already exists");
  back("/admin/users", "msg", `Added ${name}. They must choose a new password when they first sign in.`);
}

export async function resetAdminPassword(id: number, formData: FormData) {
  await requireAdmin({ owner: true });
  const target = await getAdminById(id);
  if (!target) back("/admin/users", "err", "Admin not found");
  const password = String(formData.get("password") ?? "");
  const problem = passwordProblem(password, target!.email);
  if (problem) back("/admin/users", "err", problem);
  await setAdminPassword(id, await hashPassword(password), true);
  back("/admin/users", "msg", `Password reset for ${target!.name}. They are signed out and must choose a new one.`);
}

export async function toggleAdminActive(id: number, active: boolean) {
  const me = await requireAdmin({ owner: true });
  const target = await getAdminById(id);
  if (!target) back("/admin/users", "err", "Admin not found");
  if (target!.role === "owner" || target!.id === me.id) back("/admin/users", "err", "Owner accounts cannot be deactivated");
  await setAdminActive(id, active);
  back("/admin/users", "msg", `${target!.name} ${active ? "reactivated" : "deactivated and signed out"}`);
}

export async function changeOwnPassword(formData: FormData) {
  const me = await requireAdmin({ allowPasswordChange: true });
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const hash = await getPasswordHash(me.id);
  if (!hash || !(await verifyPassword(current, hash))) back("/admin/account", "err", "Your current password is not correct");
  if (next !== confirm) back("/admin/account", "err", "The new passwords do not match");
  if (next === current) back("/admin/account", "err", "Choose a password different from the current one");
  const problem = passwordProblem(next, me.email);
  if (problem) back("/admin/account", "err", problem);
  const version = await setAdminPassword(me.id, await hashPassword(next), false);
  await createSession({ id: me.id, session_version: version }); // keep this browser signed in
  redirect("/admin?msg=" + encodeURIComponent("Password changed. Other sessions were signed out."));
}
