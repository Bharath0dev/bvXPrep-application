import { pool } from "./db";

export type AdminRole = "owner" | "admin";

export type AdminUser = {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
  active: boolean;
  must_change_password: boolean;
  session_version: number;
  created_at: string;
  last_login_at: string | null;
};

type AdminRow = AdminUser & { password_hash: string; failed_attempts: number; locked_until: string | null };

const PUBLIC_COLS = "id, email, name, role, active, must_change_password, session_version, created_at, last_login_at";

export const MAX_FAILED_ATTEMPTS = 5;
export const LOCK_MINUTES = 15;

export async function countAdmins(): Promise<number> {
  const { rows } = await pool.query<{ n: string }>("SELECT count(*) AS n FROM admin_users");
  return Number(rows[0].n);
}

export async function getAdminById(id: number): Promise<AdminUser | null> {
  const { rows } = await pool.query<AdminUser>(`SELECT ${PUBLIC_COLS} FROM admin_users WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

/** Includes the password hash and lockout state; only for the login check. */
export async function getAdminForLogin(email: string): Promise<AdminRow | null> {
  const { rows } = await pool.query<AdminRow>("SELECT * FROM admin_users WHERE lower(email) = lower($1)", [email]);
  return rows[0] ?? null;
}

export async function getPasswordHash(id: number): Promise<string | null> {
  const { rows } = await pool.query<{ password_hash: string }>("SELECT password_hash FROM admin_users WHERE id = $1", [id]);
  return rows[0]?.password_hash ?? null;
}

export async function listAdmins(): Promise<AdminUser[]> {
  const { rows } = await pool.query<AdminUser>(`SELECT ${PUBLIC_COLS} FROM admin_users ORDER BY role DESC, created_at`);
  return rows;
}

export async function createAdmin(
  input: { email: string; name: string; passwordHash: string; role: AdminRole; mustChange: boolean },
): Promise<AdminUser | null> {
  const { rows } = await pool.query<AdminUser>(
    `INSERT INTO admin_users (email, name, password_hash, role, must_change_password)
     VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING RETURNING ${PUBLIC_COLS}`,
    [input.email, input.name, input.passwordHash, input.role, input.mustChange],
  );
  return rows[0] ?? null;
}

export async function recordFailedLogin(id: number): Promise<{ locked: boolean }> {
  const { rows } = await pool.query<{ failed_attempts: number }>(
    `UPDATE admin_users SET
       failed_attempts = CASE WHEN failed_attempts + 1 >= $2 THEN 0 ELSE failed_attempts + 1 END,
       locked_until = CASE WHEN failed_attempts + 1 >= $2 THEN now() + make_interval(mins => $3) ELSE locked_until END
     WHERE id = $1 RETURNING failed_attempts`,
    [id, MAX_FAILED_ATTEMPTS, LOCK_MINUTES],
  );
  return { locked: rows[0]?.failed_attempts === 0 };
}

export async function recordSuccessfulLogin(id: number) {
  await pool.query("UPDATE admin_users SET failed_attempts = 0, locked_until = NULL, last_login_at = now() WHERE id = $1", [id]);
}

/** Changing a password signs the user out everywhere by bumping session_version. Returns the new version. */
export async function setAdminPassword(id: number, passwordHash: string, mustChange: boolean): Promise<number> {
  const { rows } = await pool.query<{ session_version: number }>(
    `UPDATE admin_users SET password_hash = $2, must_change_password = $3, session_version = session_version + 1,
       failed_attempts = 0, locked_until = NULL WHERE id = $1 RETURNING session_version`,
    [id, passwordHash, mustChange],
  );
  return rows[0]?.session_version ?? 0;
}

export async function setAdminActive(id: number, active: boolean) {
  await pool.query("UPDATE admin_users SET active = $2, session_version = session_version + 1 WHERE id = $1 AND role <> 'owner'", [id, active]);
}
