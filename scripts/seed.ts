import { config } from "dotenv";
config({ path: ".env.local" });

import { Pool } from "pg";
import { betterAuth } from "better-auth";
import { neonConnectionString } from "./db-url";

interface SeedProduct {
  name: string;
  slug: string;
  category: "jackets" | "footwear" | "denim";
  price: number;
  color: string;
  sizes: string[];
  stock: number;
  description: string;
  images: { image_url: string; image_type: "catalog" | "lifestyle"; is_primary: boolean; sort_order: number }[];
}

const seedProducts: SeedProduct[] = [
  {
    name: "Vintage Olive Hooded Jacket",
    slug: "jacket-olive-vintage",
    category: "jackets",
    price: 1599000,
    color: "Vintage Olive",
    sizes: ["S", "M", "L", "XL"],
    stock: 14,
    description:
      "Jaket canvas duck heavyweight berpotongan boxy dengan efek washed vintage olive. Lapisan thermal lining lembut, ritsleting kuningan kokoh, dan rib-knit cuff untuk proteksi urban harian.",
    images: [
      { image_url: "/images/products/jacket-olive-vintage.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
  {
    name: "Dark Olive Active Jacket",
    slug: "jacket-dark-olive",
    category: "jackets",
    price: 1699000,
    color: "Dark Olive",
    sizes: ["S", "M", "L", "XL"],
    stock: 10,
    description:
      "Siluet workwear arsitektural berwarna dark olive dengan konstruksi jahitan triple-stitched. Dirancang tahan angin dengan saku kanguru dalam dan hood berstruktur tegak.",
    images: [
      { image_url: "/images/products/jacket-dark-olive.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
  {
    name: "Detroit Tan Canvas Jacket",
    slug: "jacket-tan-detroit",
    category: "jackets",
    price: 1799000,
    color: "Carhartt Tan",
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    description:
      "Jaket workwear klasik berkerah corduroy hitam kontras dan lapisan dalam quilted hangat. Dilengkapi saku dada ber-ritsleting dan potongan cropped tegas untuk proporsi modern.",
    images: [
      { image_url: "/images/products/jacket-tan-detroit.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
  {
    name: "Black Leather Derby Shoes",
    slug: "shoes-derby-black",
    category: "footwear",
    price: 1499000,
    color: "Obsidian Black",
    sizes: ["40", "41", "42", "43", "44"],
    stock: 12,
    description:
      "Sepatu Derby 3-eyelet berbahan full-grain leather hitam pekat dengan outsole lugged karet tebal. Menyatukan siluet formal minimalis dengan durabilitas langkah urban seharian.",
    images: [
      { image_url: "/images/products/shoes-derby-black-studio.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
      { image_url: "/images/products/shoes-derby-black-lifestyle.jpg", image_type: "lifestyle", is_primary: false, sort_order: 2 },
    ],
  },
  {
    name: "High-Top Canvas Scythe Sneakers",
    slug: "shoes-high-canvas",
    category: "footwear",
    price: 899000,
    color: "Black / Off-White",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: 18,
    description:
      "Sneakers kanvas high-top hitam dengan jahitan kontras putih, toe cap karet vulcanized, dan grafis sabit khas di sisi samping. Ringan, tangguh, dan mudah dipadukan dengan denim wide-leg.",
    images: [
      { image_url: "/images/products/shoes-high-canvas-studio.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
      { image_url: "/images/products/shoes-high-canvas-lifestyle.jpg", image_type: "lifestyle", is_primary: false, sort_order: 2 },
    ],
  },
  {
    name: "Porto Washed Black Denim",
    slug: "jeans-washed-black-porto",
    category: "denim",
    price: 849000,
    color: "Washed Black",
    sizes: ["28", "30", "32", "34"],
    stock: 16,
    description:
      "Celana denim wide-straight dengan gradasi fading washed black dan aksen whisker halus. Menggunakan katun twill 13.5oz yang jatuh rapi dan nyaman bergerak.",
    images: [
      { image_url: "/images/products/jeans-washed-black-porto.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
  {
    name: "Matte Black Leather-Patch Jeans",
    slug: "jeans-black-back-view",
    category: "denim",
    price: 879000,
    color: "Matte Black",
    sizes: ["28", "30", "32", "34"],
    stock: 11,
    description:
      "Denim straight-leg hitam pekat dilengkapi leather patch cokelat tan di pinggang belakang dan jahitan tonal melengkung pada saku belakang.",
    images: [
      { image_url: "/images/products/jeans-black-back-view.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
  {
    name: "Raw Indigo Selvedge Denim",
    slug: "jeans-raw-selvedge",
    category: "denim",
    price: 1199000,
    color: "Raw Indigo",
    sizes: ["28", "30", "32", "34"],
    stock: 9,
    description:
      "Celana raw selvedge denim indigo gelap 14.5oz dengan benang jahit tembaga kontras dan tepi lipatan selvedge rapi. Membentuk karakter fading personal seiring pemakaian.",
    images: [
      { image_url: "/images/products/jeans-raw-selvedge.jpg", image_type: "catalog", is_primary: true, sort_order: 1 },
    ],
  },
];

async function seed() {
  const rawConnectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!rawConnectionString) {
    throw new Error("Missing DATABASE_URL_UNPOOLED or DATABASE_URL in .env.local");
  }

  const connectionString = neonConnectionString(rawConnectionString);
  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  const auth = betterAuth({
    database: pool,
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    emailAndPassword: { enabled: true, minPasswordLength: 6 },
    user: {
      additionalFields: {
        role: { type: "string", required: false, defaultValue: "user", input: false },
      },
    },
  });

  try {
    console.log("Seeding products & product_images...");
    for (const p of seedProducts) {
      const res = await pool.query<{ id: number }>(
        `INSERT INTO products (name, slug, category, price, description, color, sizes, stock)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name,
           category = EXCLUDED.category,
           price = EXCLUDED.price,
           description = EXCLUDED.description,
           color = EXCLUDED.color,
           sizes = EXCLUDED.sizes,
           stock = EXCLUDED.stock
         RETURNING id`,
        [p.name, p.slug, p.category, p.price, p.description, p.color, p.sizes, p.stock]
      );
      const productId = res.rows[0].id;

      for (const img of p.images) {
        await pool.query(
          `INSERT INTO product_images (product_id, image_url, image_type, is_primary, sort_order)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (product_id, image_url) DO UPDATE SET
             image_type = EXCLUDED.image_type,
             is_primary = EXCLUDED.is_primary,
             sort_order = EXCLUDED.sort_order`,
          [productId, img.image_url, img.image_type, img.is_primary, img.sort_order]
        );
      }
    }

    const testUsers = [
      { name: "Customer Nevermind", email: "user@nevermind.id", password: "user123", role: "user" as const },
      { name: "Admin Nevermind", email: "admin@nevermind.id", password: "admin123", role: "admin" as const },
    ];

    console.log("Seeding test users via Better Auth API...");
    for (const u of testUsers) {
      const existing = await pool.query<{ id: string }>(
        `SELECT "id" FROM "user" WHERE "email" = $1 LIMIT 1`,
        [u.email]
      );
      if (existing.rows.length === 0) {
        await auth.api.signUpEmail({
          body: { name: u.name, email: u.email, password: u.password },
        });
        console.log(`  + Created ${u.email}`);
      } else {
        console.log(`  = Already exists ${u.email}`);
      }
      await pool.query(
        `UPDATE "user" SET "role" = $1, "updatedAt" = NOW() WHERE "email" = $2`,
        [u.role, u.email]
      );
    }

    const prodCount = await pool.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM products");
    const imgCount = await pool.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM product_images");
    const roleCounts = await pool.query<{ role: string; total: string }>(
      `SELECT "role", COUNT(*)::text AS total FROM "user" GROUP BY "role" ORDER BY "role"`
    );

    console.log(`Done! Products: ${prodCount.rows[0].c}, Images: ${imgCount.rows[0].c}`);
    console.log("Users by role:", roleCounts.rows);
  } finally {
    await pool.end();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
