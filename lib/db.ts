import { Pool, types } from "pg";

// Return DATE columns as plain "YYYY-MM-DD" strings (no timezone shifts).
types.setTypeParser(1082, (v) => v);
// Return TIMESTAMPTZ columns as ISO strings, so values match their declared string type.
types.setTypeParser(1184, (v) => new Date(v).toISOString());

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    ssl: process.env.DATABASE_URL?.includes("sslmode=require")
      ? { rejectUnauthorized: false }
      : undefined,
  });

if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;
