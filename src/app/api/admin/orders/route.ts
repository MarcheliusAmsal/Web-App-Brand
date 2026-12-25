import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

const ALLOWED_STATUSES = new Set(["PENDING", "PAID", "SHIPPED", "CANCELLED"]);

export async function PATCH(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = (await req.json().catch(() => null)) as { id?: number; status?: string } | null;
  const orderId = Number(body?.id);
  const status = String(body?.status || "").toUpperCase();

  if (!Number.isInteger(orderId) || !ALLOWED_STATUSES.has(status)) {
    return NextResponse.json({ error: "Data status pesanan tidak valid." }, { status: 400 });
  }

  const { rowCount } = await query(
    `UPDATE orders SET status = $1 WHERE id = $2`,
    [status, orderId]
  );

  if (!rowCount) return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ ok: true, id: orderId, status });
}
