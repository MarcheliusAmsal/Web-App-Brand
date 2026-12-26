"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus } from "lucide-react";
import { CATEGORY_LABELS, formatPrice } from "@/lib/format";
import { useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  activeImageType?: "all" | "catalog" | "lifestyle";
}

export default function ProductCard({ product, activeImageType = "all" }: ProductCardProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { showToast } = useToast();
  const user = session?.user as { role?: string } | undefined;
  const [adding, setAdding] = useState(false);

  const primaryImage =
    activeImageType === "lifestyle"
      ? product.images.find((i) => i.image_type === "lifestyle") ?? product.images[0]
      : product.images.find((i) => i.is_primary) ?? product.images[0];

  const hoverImage =
    activeImageType === "lifestyle"
      ? product.images.find((i) => i.image_type === "catalog")
      : product.images.find((i) => i.image_type === "lifestyle");

  async function handleQuickAdd() {
    if (user?.role === "admin") {
      showToast("Admin tidak dapat menambah ke keranjang");
      return;
    }
    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          size: product.sizes[1] ?? product.sizes[0] ?? "M",
          quantity: 1,
        }),
      });
      if (res.status === 401) {
        router.push(`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 403) {
        showToast("Admin tidak dapat menambah ke keranjang");
        return;
      }
      if (res.ok) {
        window.dispatchEvent(new Event("nevermind:cart-updated"));
      } else {
        showToast(data.error || "Gagal menambahkan");
      }
    } catch {
      showToast("Koneksi gagal");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="group flex flex-col">
      <div className="group relative aspect-square bg-white border border-brand-border overflow-hidden mb-4">
        <Link href={`/products/${product.slug}`} className="block h-full">
          {primaryImage && (
            <img
              src={primaryImage.image_url}
              alt={product.name}
              width={600}
              height={600}
              className={`w-full h-full object-cover transition-all duration-500 ${
                hoverImage ? "group-hover:opacity-0" : "group-hover:scale-105"
              }`}
            />
          )}
          {hoverImage && (
            <img
              src={hoverImage.image_url}
              alt={`${product.name} lifestyle`}
              width={600}
              height={600}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="bg-white/95 border border-brand-border px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-dark">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
          {hoverImage && (
            <span className="bg-brand-dark text-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest">
              {activeImageType === "lifestyle" ? "Lifestyle" : "2 Foto"}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={adding || product.stock < 1}
          className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 rounded-full bg-brand-dark py-3 text-[10px] font-bold uppercase tracking-widest text-white opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          {adding ? "Memproses..." : product.stock < 1 ? "Stok Habis" : "Tambah ke Keranjang"}
        </button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/products/${product.slug}`}
            className="block text-[11px] font-bold uppercase tracking-wider text-brand-dark hover:underline truncate"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-[10px] uppercase text-brand-muted">{product.color}</p>
        </div>
        <span className="text-[11px] font-extrabold tabular-nums text-brand-dark shrink-0">
          {formatPrice(product.price)}
        </span>
      </div>
    </article>
  );
}
