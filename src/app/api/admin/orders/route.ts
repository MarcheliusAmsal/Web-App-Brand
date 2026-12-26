import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

const STATUS_SEQUENCE = ["MENUNGGU", "DIPROSES", "DIKIRIM", "SELESAI"] as const;

export async function PATCH(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = (await req.json().catch(() => null)) as { id?: number; status?: string } | null;
  const orderId = Number(body?.id);
  const status = String(body?.status || "").toUpperCase();

  if (!Number.isInteger(orderId) || !STATUS_SEQUENCE.includes(status as (typeof STATUS_SEQUENCE)[number])) {
    return NextResponse.json({ error: "Data status pesanan tidak valid." }, { status: 400 });
  }

  const current = await query<{ status: string; payment_status: string }>(
    `SELECT status, payment_status FROM orders WHERE id = $1`,
    [orderId]
  );
  if (!current.rows.length) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const currentIndex = STATUS_SEQUENCE.indexOf(
    current.rows[0].status as (typeof STATUS_SEQUENCE)[number]
  );
  const nextIndex = STATUS_SEQUENCE.indexOf(status as (typeof STATUS_SEQUENCE)[number]);
  if (nextIndex !== currentIndex + 1) {
    return NextResponse.json(
      { error: "Status pesanan hanya dapat maju satu tahap." },
      { status: 409 }
    );
  }
  if (
    current.rows[0].status === "MENUNGGU" &&
    status === "DIPROSES" &&
    current.rows[0].payment_status !== "LUNAS"
  ) {
    return NextResponse.json(
      { error: "Menunggu Pembayaran" },
      { status: 409 }
    );
  }

  const { rowCount } = await query(
    `UPDATE orders SET status = $1 WHERE id = $2 AND status = $3`,
    [status, orderId, current.rows[0].status]
  );
  if (rowCount !== 1) {
    return NextResponse.json(
      { error: "Status pesanan berubah. Muat ulang lalu coba lagi." },
      { status: 409 }
    );
  }
  return NextResponse.json({ ok: true, id: orderId, status });
}
