import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getProducts } from "@/lib/products";
import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return {
    title: product ? product.name : "Produk Tidak Ditemukan",
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const all = await getProducts();
  const related = all.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div>
      <ProductDetailClient product={product} />

      <section className="border-t border-brand-border py-20 px-5 sm:px-10 md:px-14 bg-brand-card/30">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-muted mb-2">
            Lengkapi Tampilan
          </p>
          <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-10">
            Rekomendasi Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
