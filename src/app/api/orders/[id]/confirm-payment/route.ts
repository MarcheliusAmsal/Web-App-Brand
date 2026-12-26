import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { query } from "@/lib/db";

interface ConfirmPaymentParams {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, { params }: ConfirmPaymentParams) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat membeli produk" },
      { status: 403 }
    );
  }

  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return NextResponse.json({ error: "ID pesanan tidak valid." }, { status: 400 });
  }

  const orderRes = await query<{ id: number; user_id: string; payment_status: string }>(
    `SELECT id, user_id, payment_status FROM orders WHERE id = $1`,
    [orderId]
  );
  const order = orderRes.rows[0];
  if (!order || order.user_id !== session.user.id) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }
  if (order.payment_status === "LUNAS") {
    return NextResponse.json(
      { error: "Pembayaran sudah diverifikasi." },
      { status: 409 }
    );
  }

  const updateRes = await query<{ paid_at: string }>(
    `UPDATE orders
     SET payment_status = 'LUNAS', paid_at = NOW()
     WHERE id = $1
       AND user_id = $2
       AND payment_status = 'MENUNGGU_PEMBAYARAN'
     RETURNING paid_at`,
    [orderId, session.user.id]
  );
  if (!updateRes.rows.length) {
    return NextResponse.json(
      { error: "Pembayaran tidak dapat diperbarui." },
      { status: 409 }
    );
  }

  return NextResponse.json({
    ok: true,
    orderId,
    payment_status: "LUNAS",
    paid_at: updateRes.rows[0].paid_at,
  });
}
