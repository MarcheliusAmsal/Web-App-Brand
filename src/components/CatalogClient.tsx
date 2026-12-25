"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import FilterBar from "./FilterBar";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

interface CatalogClientProps {
  initialProducts: Product[];
}

export default function CatalogClient({ initialProducts }: CatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") || "all";
  const initialType = (searchParams.get("imageType") as "all" | "catalog" | "lifestyle") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [category, setCategory] = useState(initialCategory);
  const [imageType, setImageType] = useState<"all" | "catalog" | "lifestyle">(
    ["all", "catalog", "lifestyle"].includes(initialType) ? initialType : "all"
  );
  const [search, setSearch] = useState(initialQuery);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (imageType !== "all") params.set("imageType", imageType);
    if (search.trim()) params.set("q", search.trim());

    const queryString = params.toString();
    router.replace(queryString ? `/catalog?${queryString}` : "/catalog", { scroll: false });

    setLoading(true);
    fetch(`/api/products${queryString ? `?${queryString}` : ""}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, imageType, search, router]);

  function resetFilters() {
    setCategory("all");
    setImageType("all");
    setSearch("");
  }

  return (
    <>
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-brand-border">
          <div className="flex-1 px-6 sm:px-10 md:px-14 py-12 md:py-16">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] leading-[0.95] uppercase tracking-tight text-brand-dark mb-4">
              Katalog Koleksi
            </h1>
            <p className="text-xs sm:text-sm font-medium text-brand-muted max-w-md leading-relaxed">
              Kurasi jaket workwear, sepatu kulit &amp; kanvas, serta raw selvedge denim dengan rasio visual 1:1 bersih.
            </p>
          </div>
          <div className="w-full md:w-64 px-6 sm:px-10 py-8 flex flex-col justify-end">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-1">
              Total Produk
            </span>
            <span className="text-4xl font-extrabold tabular-nums text-brand-dark">{products.length}</span>
          </div>
        </div>
      </section>

      <FilterBar
        category={category}
        imageType={imageType}
        search={search}
        onCategoryChange={setCategory}
        onImageTypeChange={setImageType}
        onSearchChange={setSearch}
      />

      <main className="max-w-[1440px] mx-auto w-full px-5 sm:px-10 md:px-14 py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-brand-card mb-4" />
                <div className="h-3 w-2/3 bg-brand-card mb-2" />
                <div className="h-3 w-1/3 bg-brand-card" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="border border-brand-border bg-brand-card/40 py-20 px-6 text-center">
            <SearchX className="w-10 h-10 text-brand-muted mx-auto mb-4" />
            <h2 className="font-display font-extrabold text-xl uppercase tracking-tight mb-2">
              Produk Tidak Ditemukan
            </h2>
            <p className="text-xs text-brand-muted max-w-sm mx-auto mb-6">
              Tidak ada produk yang cocok dengan filter kategori, jenis foto, atau kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-brand-dark px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white hover:bg-neutral-800 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} activeImageType={imageType} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
