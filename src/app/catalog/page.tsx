import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import CatalogClient from "@/components/CatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog Koleksi",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; imageType?: string; q?: string }>;
}) {
  const params = await searchParams;
  const products = await getProducts({
    category: params.category,
    imageType: params.imageType,
    search: params.q,
  });

  return (
    <Suspense fallback={<div className="p-20 text-center text-xs uppercase tracking-widest text-brand-muted">Memuat katalog...</div>}>
      <CatalogClient initialProducts={products} />
    </Suspense>
  );
}
