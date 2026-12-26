import { config } from "dotenv";
config({ path: ".env.local" });

import { Pool } from "pg";
import { neonConnectionString } from "./db-url";

function maskToken(token: string): string {
  if (!token || token.length < 10) return "••••••";
  return `${token.slice(0, 6)}••••${token.slice(-4)}`;
}

async function main() {
  const rawConnectionString = process.env.DATABASE_URL;
  if (!rawConnectionString) throw new Error("DATABASE_URL is not set in .env.local");

  const connectionString = neonConnectionString(rawConnectionString);
  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  try {
    const tableCounts = await pool.query<{ table_name: string; total: number }>(
      `SELECT 'user' AS table_name, COUNT(*)::int AS total FROM "user"
       UNION ALL SELECT 'session', COUNT(*)::int FROM "session"
       UNION ALL SELECT 'account', COUNT(*)::int FROM "account"
       UNION ALL SELECT 'verification', COUNT(*)::int FROM "verification"
       UNION ALL SELECT 'products', COUNT(*)::int FROM products
       UNION ALL SELECT 'product_images', COUNT(*)::int FROM product_images
       UNION ALL SELECT 'cart_items', COUNT(*)::int FROM cart_items
       UNION ALL SELECT 'orders', COUNT(*)::int FROM orders
       UNION ALL SELECT 'order_items', COUNT(*)::int FROM order_items
       ORDER BY table_name`
    );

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

    console.log("\n=== JUMLAH BARIS SELURUH TABEL ===");
    console.table(tableCounts.rows);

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
