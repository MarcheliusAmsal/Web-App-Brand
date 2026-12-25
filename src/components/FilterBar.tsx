"use client";

import { Search } from "lucide-react";

interface FilterBarProps {
  category: string;
  imageType: "all" | "catalog" | "lifestyle";
  search: string;
  onCategoryChange: (cat: string) => void;
  onImageTypeChange: (type: "all" | "catalog" | "lifestyle") => void;
  onSearchChange: (q: string) => void;
}

const CATEGORIES = [
  { value: "all", label: "Semua" },
  { value: "jackets", label: "Jackets" },
  { value: "footwear", label: "Footwear" },
  { value: "denim", label: "Denim" },
];

const IMAGE_TYPES: { value: "all" | "catalog" | "lifestyle"; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "catalog", label: "Katalog" },
  { value: "lifestyle", label: "Lifestyle" },
];

export default function FilterBar({
  category,
  imageType,
  search,
  onCategoryChange,
  onImageTypeChange,
  onSearchChange,
}: FilterBarProps) {
  const pill = (active: boolean) =>
    `px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors ${
      active
        ? "bg-brand-dark text-white"
        : "border border-brand-border text-brand-dark hover:border-brand-dark bg-white"
    }`;

  return (
    <section className="sticky top-[68px] z-30 bg-white border-b border-brand-border">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mr-1 shrink-0">
              Kategori:
            </span>
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-pressed={category === c.value}
                onClick={() => onCategoryChange(c.value)}
                className={pill(category === c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mr-1 shrink-0">
              Jenis Foto:
            </span>
            {IMAGE_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                aria-pressed={imageType === t.value}
                onClick={() => onImageTypeChange(t.value)}
                className={pill(imageType === t.value)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari jaket, sepatu, denim..."
            aria-label="Filter pencarian produk"
            className="w-full border border-brand-border bg-white pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:border-brand-dark"
          />
        </div>
      </div>
    </section>
  );
}
