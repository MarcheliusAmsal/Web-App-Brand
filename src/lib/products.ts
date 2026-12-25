import { query } from "./db";
import type { Product, ProductImage } from "./types";

interface ProductRow extends Record<string, unknown> {
  id: number;
  name: string;
  slug: string;
  category: "jackets" | "footwear" | "denim";
  price: number;
  description: string;
  color: string;
  sizes: string[];
  stock: number;
  created_at: Date | string;
}

interface ImageRow extends Record<string, unknown> {
  id: number;
  product_id: number;
  image_url: string;
  image_type: "catalog" | "lifestyle";
  is_primary: boolean;
  sort_order: number;
}

function attachImages(products: ProductRow[], images: ImageRow[]): Product[] {
  const byProduct = new Map<number, ProductImage[]>();
  for (const img of images) {
    const list = byProduct.get(img.product_id) ?? [];
    list.push(img);
    byProduct.set(img.product_id, list);
  }
  return products.map((p) => ({
    ...p,
    created_at: p.created_at instanceof Date ? p.created_at.toISOString() : String(p.created_at),
    images: (byProduct.get(p.id) ?? []).sort((a, b) => a.sort_order - b.sort_order),
  }));
}

export async function getProducts(filters?: {
  category?: string | null;
  imageType?: string | null;
  search?: string | null;
}): Promise<Product[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  const category = filters?.category?.trim().toLowerCase();
  if (category && ["jackets", "footwear", "denim"].includes(category)) {
    params.push(category);
    conditions.push(`p.category = $${params.length}`);
  }

  const imageType = filters?.imageType?.trim().toLowerCase();
  if (imageType && ["catalog", "lifestyle"].includes(imageType)) {
    params.push(imageType);
    conditions.push(
      `EXISTS (SELECT 1 FROM product_images pi WHERE pi.product_id = p.id AND pi.image_type = $${params.length})`
    );
  }

  const search = filters?.search?.trim();
  if (search) {
    params.push(`%${search}%`);
    conditions.push(
      `(p.name ILIKE $${params.length} OR p.description ILIKE $${params.length} OR p.color ILIKE $${params.length} OR p.category ILIKE $${params.length})`
    );
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const prodRes = await query<ProductRow>(
    `SELECT id, name, slug, category, price, description, color, sizes, stock, created_at
     FROM products p
     ${whereClause}
     ORDER BY p.id ASC`,
    params
  );

  if (!prodRes.rows.length) return [];

  const ids = prodRes.rows.map((r) => r.id);
  const imgRes = await query<ImageRow>(
    `SELECT id, product_id, image_url, image_type, is_primary, sort_order
     FROM product_images
     WHERE product_id = ANY($1::int[])
     ORDER BY sort_order ASC, id ASC`,
    [ids]
  );

  return attachImages(prodRes.rows, imgRes.rows);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const prodRes = await query<ProductRow>(
    `SELECT id, name, slug, category, price, description, color, sizes, stock, created_at
     FROM products
     WHERE slug = $1
     LIMIT 1`,
    [slug]
  );

  if (!prodRes.rows.length) return null;

  const product = prodRes.rows[0];
  const imgRes = await query<ImageRow>(
    `SELECT id, product_id, image_url, image_type, is_primary, sort_order
     FROM product_images
     WHERE product_id = $1
     ORDER BY sort_order ASC, id ASC`,
    [product.id]
  );

  return attachImages([product], imgRes.rows)[0];
}
