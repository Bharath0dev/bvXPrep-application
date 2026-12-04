import { createHmac, randomBytes, scrypt, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { type AdminUser, getAdminById } from "./admins";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;
export const MIN_PASSWORD_LENGTH = 10;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET is not set");
  return s;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, key) => (err ? reject(err) : resolve(key))),
  );

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("hex")}$${(await derive(password, salt)).toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [kind, salt, key] = stored.split("$");
  if (kind !== "scrypt" || !salt || !key) return false;
  const expected = Buffer.from(key, "hex");
  const actual = await derive(password, Buffer.from(salt, "hex"));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

// Used only to give a failed lookup the same cost as a real password check.
const DUMMY_HASH = "scrypt$00000000000000000000000000000000$" + "00".repeat(64);
export const burnPasswordCheck = () => verifyPassword("x", DUMMY_HASH);

/** First-run owner credentials from the environment. Only honoured while no admin accounts exist. */
export function matchesBootstrapLogin(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return false;
  const okEmail = safeEqual(email.trim().toLowerCase(), adminEmail.trim().toLowerCase());
  const okPass = safeEqual(password, adminPassword);
  return okEmail && okPass;
}

export function passwordProblem(password: string, email: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters`;
  if (password.toLowerCase() === email.toLowerCase()) return "The password cannot be the same as the email";
  return null;
}

// The cookie holds "userId.sessionVersion.expiry.signature". The user is re-checked in the database on every
// request, so deactivating an account or changing its password takes effect immediately.
export async function createSession(user: Pick<AdminUser, "id" | "session_version">) {
  const payload = `${user.id}.${user.session_version}.${Date.now() + MAX_AGE * 1000}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return null;
  const i = v.lastIndexOf(".");
  const payload = v.slice(0, i);
  if (!safeEqual(v.slice(i + 1), sign(payload))) return null;
  const [id, version, exp] = payload.split(".").map(Number);
  if (!Number.isInteger(id) || !(exp > Date.now())) return null;
  const user = await getAdminById(id);
  return user && user.active && user.session_version === version ? user : null;
});

export async function isAdmin() {
  return (await getAdmin()) !== null;
}

/**
 * Returns the signed-in admin or redirects to the login page. An admin who was given a temporary password is
 * sent to the account page until they choose their own.
 */
export async function requireAdmin(opts: { allowPasswordChange?: boolean; owner?: boolean } = {}): Promise<AdminUser> {
  const user = await getAdmin();
  if (!user) redirect("/admin/login");
  if (user.must_change_password && !opts.allowPasswordChange) redirect("/admin/account");
  if (opts.owner && user.role !== "owner") redirect("/admin");
  return user;
}
