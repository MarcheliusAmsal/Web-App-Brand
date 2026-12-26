import Link from "next/link";
import type { Metadata } from "next";
import { Package } from "lucide-react";
import { requireUser } from "@/lib/session";
import { query } from "@/lib/db";
import { formatDate, formatPrice } from "@/lib/format";
import type { PaymentStatus } from "@/lib/payment";
import type { OrderDTO } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Riwayat Pesanan",
};

const STATUS_LABELS: Record<OrderDTO["status"], string> = {
  MENUNGGU: "Menunggu",
  DIPROSES: "Diproses",
  DIKIRIM: "Dikirim",
  SELESAI: "Selesai",
};

const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  MENUNGGU_PEMBAYARAN: "Menunggu Pembayaran",
  LUNAS: "Lunas",
};

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; success?: string; payment?: string }>;
}) {
  const session = await requireUser("/orders");
  const params = await searchParams;

  const { rows: orderRows } = await query<Omit<OrderDTO, "items"> & Record<string, unknown>>(
    `SELECT id, order_code, status, payment_method, payment_status, paid_at, payment_ref, shipping_method,
            shipping_name, shipping_email, shipping_phone, shipping_address, shipping_city,
            shipping_postal, courier_notes, promo_code, subtotal, discount, shipping_cost, total, created_at
     FROM orders
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [session.user.id]
  );

  let orders: OrderDTO[] = [];
  if (orderRows.length) {
    const ids = orderRows.map((o) => o.id);
    const { rows: itemRows } = await query<OrderDTO["items"][number] & { order_id: number } & Record<string, unknown>>(
      `SELECT id, order_id, product_id, product_name, image_url, size, unit_price, quantity
       FROM order_items
       WHERE order_id = ANY($1::int[])
       ORDER BY id ASC`,
      [ids]
    );
    const byOrder = new Map<number, OrderDTO["items"]>();
    for (const item of itemRows) {
      const list = byOrder.get(item.order_id) ?? [];
      list.push(item);
      byOrder.set(item.order_id, list);
    }
    orders = orderRows.map((o) => ({
      ...o,
      created_at: String(o.created_at),
      items: byOrder.get(o.id) ?? [],
    }));
  }

  return (
    <main>
      <section className="bg-brand-surface border-b border-brand-border py-12 px-5 sm:px-10 md:px-14">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#4A4A4F] mb-2">
            Akun: {session.user.email}
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight">
            Pesanan Saya
          </h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 py-12">
        {params.success === "1" && params.created && (
          <div role="status" className="mb-6 border border-emerald-700 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            Pesanan <strong className="font-mono">{params.created}</strong> berhasil dibuat dan tersimpan di Neon DB.
          </div>
        )}
        {params.payment === "confirmed" && (
          <div role="status" className="mb-6 border border-emerald-700 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            Pembayaran simulasi telah diverifikasi. Pesanan menunggu diproses admin.
          </div>
        )}
        {orders.length === 0 ? (
          <div className="border border-brand-border bg-brand-card/40 px-6 py-20 text-center">
            <Package className="w-12 h-12 text-brand-muted mx-auto mb-5" />
            <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight mb-3">
              Belum Ada Pesanan
            </h2>
            <p className="text-sm text-brand-muted mb-7">
              Riwayat pesanan Anda yang terhubung ke Neon DB akan muncul di sini setelah checkout.
            </p>
            <Link
              href="/catalog"
              className="inline-flex rounded-full bg-brand-dark px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <article key={order.id} className="border border-brand-border bg-white">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border bg-brand-card/40 px-6 py-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <span className="font-mono font-extrabold">{order.order_code}</span>
                    <span className="text-brand-muted">{formatDate(order.created_at)}</span>
                    <span className="text-brand-muted">{order.payment_method}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`border px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${
                        order.status === "DIKIRIM" || order.status === "SELESAI"
                          ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                          : "border-brand-dark bg-white text-brand-dark"
                      }`}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                    <span
                      className={`border px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${
                        order.payment_status === "LUNAS"
                          ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                          : "border-red-300 bg-red-50 text-red-700"
                      }`}
                    >
                      {PAYMENT_LABELS[order.payment_status]}
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-brand-border px-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-4 min-w-0">
                        {item.image_url && (
                          <img src={item.image_url} alt={item.product_name} width={56} height={56} className="w-14 h-14 border border-brand-border object-cover shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase truncate">{item.product_name}</p>
                          <p className="text-[10px] text-brand-muted uppercase">Ukuran {item.size} · Qty {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold tabular-nums shrink-0">
                        {formatPrice(item.unit_price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-brand-border px-6 py-4 flex flex-wrap justify-between items-center gap-4 text-xs">
                  <div className="text-brand-muted space-y-1">
                    <p>
                      Kirim ke: <strong className="text-brand-dark">{order.shipping_name}</strong>
                    </p>
                    <p>{order.shipping_phone}</p>
                    <p>
                      {order.shipping_address}, {order.shipping_city}
                      {order.shipping_postal ? ` ${order.shipping_postal}` : ""}
                    </p>
                    {order.courier_notes && <p>Catatan: {order.courier_notes}</p>}
                    <p>Pengiriman: {order.shipping_method}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <p className="text-sm font-extrabold tabular-nums">
                      Total: {formatPrice(order.total)}
                    </p>
                    {order.payment_status === "MENUNGGU_PEMBAYARAN" &&
                      order.payment_method === "QRIS Instan" && (
                        <Link
                          href={`/orders/${order.id}/pay`}
                          className="rounded-full bg-[#ED1C24] px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white hover:bg-[#DC2626]"
                        >
                          Lanjutkan Bayar QRIS
                        </Link>
                      )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
