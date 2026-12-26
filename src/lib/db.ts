import { Pool } from "pg";

declare global {
  var __nevermindPgPool: Pool | undefined;
}

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set in environment.");
  }
  const parsed = new URL(url);
  parsed.searchParams.set("uselibpqcompat", "true");
  return parsed.toString();
}

export const pool =
  globalThis.__nevermindPgPool ??
  new Pool({
    connectionString: getDatabaseUrl(),
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__nevermindPgPool = pool;
}

export async function query<T extends Record<string, unknown> = Record<string, unknown>>(
  text: string,
  params?: unknown[]
): Promise<{ rows: T[]; rowCount: number | null }> {
  const result = await pool.query<T>(text, params);
  return { rows: result.rows, rowCount: result.rowCount };
}
