import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const category = searchParams.get("category");
    const imageType = searchParams.get("imageType");
    const search = searchParams.get("q");

    const products = await getProducts({ category, imageType, search });
    return NextResponse.json({ products, count: products.length });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Gagal memuat katalog produk." }, { status: 500 });
  }
}
