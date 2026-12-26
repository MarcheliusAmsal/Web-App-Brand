import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";
import { maskToken } from "@/lib/format";

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: admin role required" }, { status: 403 });
  }

  try {
    const [usersRes, sessionsRes, rolesRes, ordersRes, productsRes] = await Promise.all([
      query<{ id: string; name: string; email: string; role: string; createdAt: string }>(
        `SELECT "id", "name", "email", "role", "createdAt"
         FROM "user"
         ORDER BY "createdAt" DESC
         LIMIT 20`
      ),
      query<{ userId: string; token: string; expiresAt: string; ipAddress: string | null }>(
        `SELECT "userId", "token", "expiresAt", "ipAddress"
         FROM "session"
         WHERE "expiresAt" > NOW()
         ORDER BY "expiresAt" DESC
         LIMIT 25`
      ),
      query<{ role: string; total: number }>(
        `SELECT "role", COUNT(*)::int AS total
         FROM "user"
         GROUP BY "role"
         ORDER BY "role"`
      ),
      query<{
        id: number;
        order_code: string;
        status: string;
        shipping_name: string;
        shipping_email: string;
        payment_method: string;
        payment_status: string;
        total: number;
        created_at: string;
      }>(
        `SELECT id, order_code, status, shipping_name, shipping_email, payment_method, payment_status, total, created_at
         FROM orders
         ORDER BY created_at DESC
         LIMIT 20`
      ),
      query<{ id: number; name: string; stock: number }>(
        `SELECT id, name, stock
         FROM products
         ORDER BY id ASC`
      ),
    ]);

    return NextResponse.json({
      recentUsers: usersRes.rows,
      activeSessions: sessionsRes.rows.map((s) => ({
        userId: s.userId,
        token: maskToken(s.token),
        expiresAt: s.expiresAt,
        ipAddress: s.ipAddress ?? "-",
      })),
      roleCounts: rolesRes.rows,
      recentOrders: ordersRes.rows,
      productStocks: productsRes.rows,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json({ error: "Gagal mengambil statistik admin." }, { status: 500 });
  }
}
