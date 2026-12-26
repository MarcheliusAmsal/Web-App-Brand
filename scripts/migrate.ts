import { config } from "dotenv";
config({ path: ".env.local" });

import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { neonConnectionString } from "./db-url";

async function migrate() {
  const rawConnectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!rawConnectionString) {
    throw new Error("Missing DATABASE_URL_UNPOOLED or DATABASE_URL in .env.local");
  }

  const connectionString = neonConnectionString(rawConnectionString);
  const sql = fs.readFileSync(path.join(process.cwd(), "scripts", "schema.sql"), "utf8");
  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    console.log("Running database schema migration on Neon PostgreSQL...");
    await pool.query(sql);
    const { rows } = await pool.query<{ table_name: string }>(
      `SELECT table_name
       FROM information_schema.tables
       WHERE table_schema = 'public'
       ORDER BY table_name`
    );
    console.log("Tables ready:", rows.map((r) => r.table_name).join(", "));
  } finally {
    await pool.end();
  }
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
