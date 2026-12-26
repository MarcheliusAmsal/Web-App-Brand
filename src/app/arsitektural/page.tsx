import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fungsional Arsitektural",
};

export default async function ArsitekturalPage() {
  const products = await getProducts();
  const showcase = products.slice(0, 4);

  return (
    <main>
      <section className="bg-brand-surface border-b border-brand-border py-20 sm:py-28 px-6 sm:px-10 md:px-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 lg:gap-12 xl:gap-16 items-center">
          <div className="min-w-0 max-w-full overflow-hidden">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-[#4A4A4F] block mb-5">
              Filosofi Koleksi
            </span>
            <h1 className="font-display font-extrabold text-[clamp(1.25rem,2.4vw,2.6rem)] uppercase tracking-normal leading-[1.08] mb-6 max-w-full overflow-hidden">
              <span className="block max-w-full">INDIFFERENCE</span>
              <span className="block max-w-full">LOOKS GOOD.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#4A4A4F] max-w-md leading-relaxed mb-9">
              Pendekatan desain monokrom arsitektural yang mengutamakan struktur potongan, material kelas workwear, dan durabilitas jangka panjang.
            </p>
            <Link
              href="/catalog"
              className="inline-flex rounded-full bg-brand-dark px-9 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors"
            >
              Jelajahi Katalog
            </Link>
          </div>
          <div className="relative z-10 min-w-0 grid grid-cols-2 gap-4">
            <div className="aspect-square bg-white border border-brand-border overflow-hidden">
              <img src="/images/products/jacket-tan-detroit.jpg" alt="Detroit Tan Canvas Jacket" width={600} height={600} className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white border border-brand-border overflow-hidden">
              <img src="/images/products/jeans-raw-selvedge.jpg" alt="Raw Indigo Selvedge Denim" width={600} height={600} className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white border border-brand-border overflow-hidden">
              <img src="/images/products/shoes-high-canvas-lifestyle.jpg" alt="High-Top Canvas Scythe Sneakers" width={600} height={600} className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white border border-brand-border overflow-hidden">
              <img src="/images/products/jacket-dark-olive.jpg" alt="Dark Olive Active Jacket" width={600} height={600} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-10 md:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between mb-12 gap-4">
            <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight">Paling Laris</h2>
            <Link href="/catalog" className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-dark pb-1">
              Semua Produk
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcase.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
