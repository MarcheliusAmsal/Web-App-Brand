import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { pool, query } from "@/lib/db";
import type { CartItemDTO } from "@/lib/types";

async function loadUserCart(userId: string): Promise<CartItemDTO[]> {
  const { rows } = await query<CartItemDTO & Record<string, unknown>>(
    `SELECT
       ci.id,
       ci.product_id,
       p.name,
       p.slug,
       p.category,
       p.price,
       p.color,
       ci.size,
       ci.quantity,
       p.stock,
       COALESCE(
         (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = TRUE LIMIT 1),
         (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.sort_order ASC LIMIT 1),
         ''
       ) AS image_url
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.user_id = $1
     ORDER BY ci.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat menambah ke keranjang" },
      { status: 403 }
    );
  }

  const items = await loadUserCart(session.user.id);
  const count = items.reduce((s, i) => s + Number(i.quantity), 0);
  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  return NextResponse.json({ items, count, subtotal });
}

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat menambah ke keranjang" },
      { status: 403 }
    );
  }

  const body = (await req.json().catch(() => null)) as {
    productId?: number;
    size?: string;
    quantity?: number;
  } | null;

  const productId = Number(body?.productId);
  const size = String(body?.size || "").trim();
  const qty = Math.max(1, Math.min(20, Number(body?.quantity) || 1));

  if (!Number.isInteger(productId) || productId <= 0 || !size) {
    return NextResponse.json({ error: "Data produk atau ukuran tidak valid." }, { status: 400 });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const prod = await client.query<{ id: number; stock: number; sizes: string[] }>(
      `SELECT id, stock, sizes FROM products WHERE id = $1 FOR UPDATE`,
      [productId]
    );
    if (!prod.rows.length) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 404 });
    }

    const product = prod.rows[0];
    if (!product.sizes.includes(size)) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Ukuran produk tidak valid." }, { status: 400 });
    }
    if (product.stock < 1) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Stok produk sedang habis." }, { status: 409 });
    }

    await client.query(
      `INSERT INTO cart_items (user_id, product_id, size, quantity)
       VALUES ($1, $2, $3, LEAST($4::int, $5::int))
       ON CONFLICT (user_id, product_id, size)
       DO UPDATE SET quantity = LEAST(cart_items.quantity + EXCLUDED.quantity, $5::int), updated_at = NOW()`,
      [session.user.id, productId, size, qty, product.stock]
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("POST /api/cart failed:", error);
    return NextResponse.json({ error: "Gagal menambahkan produk ke keranjang." }, { status: 500 });
  } finally {
    client.release();
  }

  const items = await loadUserCart(session.user.id);
  const count = items.reduce((s, i) => s + Number(i.quantity), 0);
  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  return NextResponse.json({ items, count, subtotal });
}

export async function PATCH(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat menambah ke keranjang" },
      { status: 403 }
    );
  }

  const body = (await req.json().catch(() => null)) as { id?: number; quantity?: number } | null;
  const itemId = Number(body?.id);
  const qty = Number(body?.quantity);
  if (!Number.isInteger(itemId) || itemId <= 0 || !Number.isInteger(qty)) {
    return NextResponse.json({ error: "Parameter tidak valid." }, { status: 400 });
  }

  if (qty <= 0) {
    await query(`DELETE FROM cart_items WHERE id = $1 AND user_id = $2`, [itemId, session.user.id]);
  } else {
    await query(
      `UPDATE cart_items ci
       SET quantity = LEAST($1, p.stock), updated_at = NOW()
       FROM products p
       WHERE ci.id = $2 AND ci.user_id = $3 AND p.id = ci.product_id`,
      [qty, itemId, session.user.id]
    );
  }

  const items = await loadUserCart(session.user.id);
  const count = items.reduce((s, i) => s + Number(i.quantity), 0);
  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  return NextResponse.json({ items, count, subtotal });
}

export async function DELETE(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role === "admin") {
    return NextResponse.json(
      { error: "Admin tidak dapat menambah ke keranjang" },
      { status: 403 }
    );
  }

  const idParam = req.nextUrl.searchParams.get("id");
  if (idParam) {
    await query(`DELETE FROM cart_items WHERE id = $1 AND user_id = $2`, [Number(idParam), session.user.id]);
  } else {
    await query(`DELETE FROM cart_items WHERE user_id = $1`, [session.user.id]);
  }

  const items = await loadUserCart(session.user.id);
  const count = items.reduce((s, i) => s + Number(i.quantity), 0);
  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  return NextResponse.json({ items, count, subtotal });
}
