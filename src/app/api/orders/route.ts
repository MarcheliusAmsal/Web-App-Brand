import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { auth } from "@/lib/auth";
import { pool, query } from "@/lib/db";
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, SHIPPING_RATES } from "@/lib/format";

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat membeli produk" },
      { status: 403 }
    );
  }

  const { rows: orders } = await query(
    `SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC`,
    [session.user.id]
  );

  if (!orders.length) return NextResponse.json({ orders: [] });

  const ids = orders.map((o) => Number(o.id));
  const { rows: items } = await query(
    `SELECT * FROM order_items WHERE order_id = ANY($1::int[]) ORDER BY id ASC`,
    [ids]
  );

  const byOrder = new Map<number, typeof items>();
  for (const item of items) {
    const oid = Number(item.order_id);
    const list = byOrder.get(oid) ?? [];
    list.push(item);
    byOrder.set(oid, list);
  }

  return NextResponse.json({
    orders: orders.map((o) => ({ ...o, items: byOrder.get(Number(o.id)) ?? [] })),
  });
}

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat membeli produk" },
      { status: 403 }
    );
  }

  const body = (await req.json().catch(() => null)) as {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    postal?: string;
    notes?: string;
    shippingMethod?: string;
    paymentMethod?: string;
    vaBank?: string;
    ewalletProvider?: string;
    promoCode?: string;
  } | null;

  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim();
  const phone = String(body?.phone || "").trim();
  const address = String(body?.address || "").trim();
  const city = String(body?.city || "").trim();
  const postal = String(body?.postal || "").trim() || null;
  const notes = String(body?.notes || "").trim() || null;
  const shippingMethod = SHIPPING_RATES[body?.shippingMethod || "regular"] ? String(body?.shippingMethod || "regular") : "regular";
  const paymentMethodRaw = String(body?.paymentMethod || "qris");
  const allowedPaymentMethods = new Set(["qris", "va", "ewallet", "card"]);
  const paymentMethod = allowedPaymentMethods.has(paymentMethodRaw)
    ? paymentMethodRaw
    : "qris";

  if (!name || !email || !phone || !address || !city) {
    return NextResponse.json({ error: "Lengkapi seluruh kolom pengiriman wajib." }, { status: 400 });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const cartRes = await client.query<{
      product_id: number;
      name: string;
      price: number;
      size: string;
      quantity: number;
      stock: number;
      image_url: string | null;
    }>(
      `SELECT
         ci.product_id,
         p.name,
         p.price,
         ci.size,
         ci.quantity,
         p.stock,
         (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.is_primary DESC, pi.sort_order ASC LIMIT 1) AS image_url
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = $1
       FOR UPDATE OF ci, p`,
      [session.user.id]
    );

    if (!cartRes.rows.length) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Keranjang belanja kosong." }, { status: 400 });
    }

    const insufficient = cartRes.rows.find(
      (item) => Number(item.quantity) > Number(item.stock)
    );
    if (insufficient) {
      await client.query("ROLLBACK");
      return NextResponse.json(
        { error: `Stok ${insufficient.name} tidak cukup untuk jumlah yang diminta.` },
        { status: 409 }
      );
    }

    const subtotal = cartRes.rows.reduce(
      (sum, r) => sum + Number(r.price) * Number(r.quantity),
      0
    );
    let shippingCost = SHIPPING_RATES[shippingMethod].price;
    if (subtotal >= FREE_SHIPPING_THRESHOLD && shippingMethod === "regular") shippingCost = 0;

    let discount = 0;
    let promoCode: string | null = null;
    const rawPromo = String(body?.promoCode || "").trim().toUpperCase();
    if (rawPromo && PROMO_CODES[rawPromo]) {
      const promo = PROMO_CODES[rawPromo];
      if (promo.type === "percent") {
        discount = Math.round(subtotal * (promo.value / 100));
        promoCode = rawPromo;
      } else if (promo.type === "fixed" && subtotal >= (promo.minSubtotal || 0)) {
        discount = promo.value;
        promoCode = rawPromo;
      } else if (promo.type === "freeship" && shippingMethod === "regular") {
        shippingCost = 0;
        promoCode = rawPromo;
      }
    }

    const total = Math.max(0, subtotal - discount + shippingCost);
    const rand = randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
    const orderCode = `NVM-${Date.now()}-${rand}`;

    const vaBank = String(body?.vaBank || "BCA");
    const ewallet = String(body?.ewalletProvider || "GoPay");
    const paymentLabel =
        paymentMethod === "va"
        ? `Virtual Account ${vaBank}`
        : paymentMethod === "ewallet"
          ? `E-Wallet ${ewallet}`
          : paymentMethod === "card"
            ? "Kartu Kredit / Debit"
            : "QRIS Instan";

    const vaPrefixes: Record<string, string> = { BCA: "88010", Mandiri: "89508", BNI: "82770", BRI: "12808" };
    const paymentRef =
      paymentMethod === "va"
        ? `${vaPrefixes[vaBank] || "88010"} ${rand.slice(0, 3)} ${rand.slice(3)} ${Math.floor(10 + Math.random() * 89)}`
        : paymentMethod === "qris"
          ? `QRIS-${rand}`
          : null;

    const status = "MENUNGGU";
    const paymentStatus = "MENUNGGU_PEMBAYARAN";

    const orderInsert = await client.query<{ id: number }>(
      `INSERT INTO orders (
         order_code, user_id, status, payment_method, payment_status, payment_ref, shipping_method,
         shipping_name, shipping_email, shipping_phone, shipping_address, shipping_city,
         shipping_postal, courier_notes, promo_code, subtotal, discount, shipping_cost, total
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
       RETURNING id`,
      [
        orderCode,
        session.user.id,
        status,
        paymentLabel,
        paymentStatus,
        paymentRef,
        SHIPPING_RATES[shippingMethod].label,
        name,
        email,
        phone,
        address,
        city,
        postal,
        notes,
        promoCode,
        subtotal,
        discount,
        shippingCost,
        total,
      ]
    );

    const orderId = orderInsert.rows[0].id;
    for (const item of cartRes.rows) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, image_url, size, unit_price, quantity)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [orderId, item.product_id, item.name, item.image_url, item.size, item.price, item.quantity]
      );
      const stockUpdate = await client.query(
        `UPDATE products
         SET stock = stock - $1
         WHERE id = $2 AND stock >= $1`,
        [item.quantity, item.product_id]
      );
      if (stockUpdate.rowCount !== 1) {
        throw new Error(`Stock update failed for product ${item.product_id}`);
      }
    }

    await client.query(`DELETE FROM cart_items WHERE user_id = $1`, [session.user.id]);
    await client.query("COMMIT");

    return NextResponse.json({
      order: {
        id: orderId,
        order_code: orderCode,
        status,
        payment_method: paymentLabel,
        payment_status: paymentStatus,
        payment_ref: paymentRef,
        subtotal,
        discount,
        shipping_cost: shippingCost,
        total,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("POST /api/orders error:", error);
    return NextResponse.json({ error: "Gagal memproses pesanan." }, { status: 500 });
  } finally {
    client.release();
  }
}
