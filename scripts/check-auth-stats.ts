import { config } from "dotenv";
config({ path: ".env.local" });

import { Pool } from "pg";

function maskToken(token: string): string {
  if (!token || token.length < 10) return "••••••";
  return `${token.slice(0, 6)}••••${token.slice(-4)}`;
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set in .env.local");

  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  try {
    const users = await pool.query<{
      id: string;
      name: string;
      email: string;
      role: string;
      createdAt: Date;
    }>(
      `SELECT "id", "name", "email", "role", "createdAt"
       FROM "user"
       ORDER BY "createdAt" DESC
       LIMIT 20`
    );

    const sessions = await pool.query<{
      userId: string;
      token: string;
      expiresAt: Date;
      ipAddress: string | null;
    }>(
      `SELECT "userId", "token", "expiresAt", "ipAddress"
       FROM "session"
       WHERE "expiresAt" > NOW()
       ORDER BY "expiresAt" DESC
       LIMIT 20`
    );

    const roleCounts = await pool.query<{ role: string; total: number }>(
      `SELECT "role", COUNT(*)::int AS total
       FROM "user"
       GROUP BY "role"
       ORDER BY "role"`
    );

    console.log("\n=== JUMLAH USER PER ROLE ===");
    console.table(roleCounts.rows);

    console.log("\n=== PENGGUNA TERBARU ===");
    console.table(
      users.rows.map((u) => ({
        id: u.id.slice(0, 12) + "…",
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: new Date(u.createdAt).toISOString(),
      }))
    );

    console.log("\n=== SESSION AKTIF ===");
    if (sessions.rows.length === 0) {
      console.log("(belum ada session aktif)");
    } else {
      console.table(
        sessions.rows.map((s) => ({
          userId: s.userId.slice(0, 12) + "…",
          token: maskToken(s.token),
          expiresAt: new Date(s.expiresAt).toISOString(),
          ipAddress: s.ipAddress ?? "-",
        }))
      );
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("check-auth-stats failed:", err);
  process.exit(1);
});
