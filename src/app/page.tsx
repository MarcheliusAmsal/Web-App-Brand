import Link from "next/link";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-brand-surface border-b border-brand-border min-h-[calc(100dvh-68px)] flex items-center px-6 sm:px-10 md:px-20 py-14">
        <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 lg:gap-12 xl:gap-16 items-center">
          <div className="min-w-0 max-w-full overflow-hidden">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.4em] text-[#4A4A4F] mb-6">
              COLLECTION 2026
            </span>
            <h1 className="font-display font-extrabold text-[clamp(1.25rem,2.4vw,2.6rem)] leading-[1.08] tracking-normal text-brand-dark mb-7 max-w-full overflow-hidden">
              <span className="block max-w-full">INDIFFERENCE</span>
              <span className="block max-w-full">LOOKS GOOD.</span>
            </h1>
            <p className="text-sm md:text-base font-medium text-[#4A4A4F] max-w-sm mb-10 leading-relaxed">
              Mendefinisikan ulang pakaian fungsional dengan pendekatan minimalis arsitektural. Dibuat untuk mobilitas tinggi di lingkungan urban.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="px-9 py-4 bg-brand-dark text-white rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors"
              >
                Ke Katalog
              </Link>
              <Link
                href="/arsitektural"
                className="px-8 py-4 border border-brand-dark text-brand-dark rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-dark hover:text-white transition-colors"
              >
                Arsitektural
              </Link>
            </div>
          </div>

          <div className="relative z-10 min-w-0 flex items-center justify-center">
            <div className="w-full max-w-[480px] aspect-square bg-white border border-brand-border shadow-xl overflow-hidden">
              <img
                src="/images/products/jacket-olive-vintage.jpg"
                alt="Vintage Olive Hooded Jacket NEVERMIND"
                width={480}
                height={480}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 sm:-left-6 w-28 h-28 sm:w-36 sm:h-36 bg-white border border-brand-border p-4 flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest leading-loose text-center">
                NEVERMIND<br />EST. 2026<br />SUB/ID
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (1:1 Grid from Neon DB) */}
      <section className="py-20 sm:py-24 px-5 sm:px-10 md:px-20 border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between mb-12 sm:mb-16 gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-muted mb-2 block">
                Kurasi Neon DB
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">
                Koleksi Unggulan
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-dark pb-1 hover:text-brand-muted transition-colors shrink-0"
            >
              Lihat Semua Produk
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <div className="relative w-full aspect-square lg:aspect-auto lg:h-full lg:min-h-[520px] bg-white border-b lg:border-b-0 lg:border-r border-brand-border overflow-hidden">
          <img
            src="/images/products/shoes-derby-black-lifestyle.jpg"
            alt="Black Leather Derby Shoes Lifestyle"
            width={720}
            height={720}
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center items-start">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-neutral-400 mb-5">
            Lookbook 2026
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6 leading-tight">
            Sorotan Musim<br />Panas 2026
          </h2>
          <p className="text-sm text-neutral-300 max-w-sm mb-10 leading-loose">
            Koleksi terbatas yang memadukan workwear jackets, sepatu kulit &amp; kanvas, serta raw selvedge denim dalam estetika monokrom yang tahan lama.
          </p>
          <Link
            href="/catalog"
            className="px-9 py-4 border border-white text-white rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-brand-dark transition-colors"
          >
            Lihat Koleksi
          </Link>
        </div>
      </section>
    </main>
  );
}
