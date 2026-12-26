import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { query } from "@/lib/db";
import type { PaymentStatus } from "@/lib/payment";
import QrisPaymentClient from "@/components/QrisPaymentClient";

export const dynamic = "force-dynamic";

interface PayPageProps {
  params: Promise<{ id: string }>;
}

interface PayOrder {
  id: number;
  order_code: string;
  user_id: string;
  payment_status: PaymentStatus;
  total: number;
}

export default async function QrisPayPage({ params }: PayPageProps) {
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) notFound();

  const session = await requireUser(`/orders/${orderId}/pay`);
  const { rows } = await query<PayOrder & Record<string, unknown>>(
    `SELECT id, order_code, user_id, payment_status, total
     FROM orders
     WHERE id = $1 AND user_id = $2
     LIMIT 1`,
    [orderId, session.user.id]
  );
  if (!rows.length) notFound();

  const order = rows[0];
  return (
    <QrisPaymentClient
      orderId={order.id}
      orderCode={order.order_code}
      total={Number(order.total)}
      paymentStatus={order.payment_status}
    />
  );
}
