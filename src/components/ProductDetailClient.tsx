"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { CATEGORY_LABELS, formatPrice } from "@/lib/format";
import { useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";
import type { Product } from "@/lib/types";

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { data: session } = useSession();
  const { showToast } = useToast();
  const user = session?.user as { role?: string } | undefined;
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0] ?? "M");
  const [qty, setQty] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const mainImage = product.images[selectedImageIdx] ?? product.images[0];

  async function addToCart(redirectToCheckout: boolean) {
    if (user?.role === "admin") {
      showToast(
        redirectToCheckout
          ? "Admin tidak dapat membeli produk"
          : "Admin tidak dapat menambah ke keranjang"
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          size: selectedSize,
          quantity: qty,
        }),
      });
      if (res.status === 401) {
        router.push(`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`);
        return;
      }
      const data = await res.json();
      if (res.status === 403) {
        showToast(
          redirectToCheckout
            ? "Admin tidak dapat membeli produk"
            : "Admin tidak dapat menambah ke keranjang"
        );
        return;
      }
      if (!res.ok) {
        showToast(data.error || "Gagal menambahkan produk.");
        return;
      }
      window.dispatchEvent(new Event("nevermind:cart-updated"));
      if (redirectToCheckout) {
        router.push("/checkout");
      }
    } catch {
      showToast("Terjadi kesalahan koneksi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-8">
        <Link href="/catalog" className="hover:text-brand-dark">Katalog</Link>
        <span className="mx-3 text-brand-border">/</span>
        <Link href={`/catalog?category=${product.category}`} className="hover:text-brand-dark">
          {CATEGORY_LABELS[product.category] ?? product.category}
        </Link>
        <span className="mx-3 text-brand-border">/</span>
        <span className="text-brand-dark">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 sm:gap-5">
          {product.images.length > 1 && (
            <div className="flex sm:flex-col gap-3 sm:w-24 shrink-0 overflow-x-auto no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative aspect-square w-20 sm:w-full shrink-0 border bg-white overflow-hidden transition-colors ${
                    idx === selectedImageIdx ? "border-brand-dark" : "border-brand-border hover:border-brand-dark"
                  }`}
                >
                  <img src={img.image_url} alt={`${product.name} ${img.image_type}`} width={160} height={160} className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 inset-x-0 bg-brand-dark/80 text-white text-[8px] font-bold uppercase py-0.5 text-center">
                    {img.image_type}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="relative flex-1 aspect-square bg-white border border-brand-border overflow-hidden">
            {mainImage && (
              <img src={mainImage.image_url} alt={product.name} width={900} height={900} className="w-full h-full object-cover" />
            )}
            {mainImage && (
              <span className="absolute top-4 left-4 bg-white/95 border border-brand-border px-3 py-1 text-[9px] font-bold uppercase tracking-widest">
                Foto {mainImage.image_type === "lifestyle" ? "Lifestyle" : "Katalog"}
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-7">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-brand-dark text-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest">
                {CATEGORY_LABELS[product.category] ?? product.category}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                Stok: {product.stock} unit
              </span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight leading-tight mb-3">
              {product.name}
            </h1>
            <p className="text-2xl font-extrabold tabular-nums">{formatPrice(product.price)}</p>
          </div>

          <p className="text-sm text-brand-muted leading-relaxed">{product.description}</p>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-1">
              Warna: <span className="text-brand-dark">{product.color}</span>
            </p>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-3">
              Pilih Ukuran
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`py-3.5 border text-[11px] font-bold uppercase tracking-widest transition-colors ${
                    selectedSize === size
                      ? "bg-brand-dark text-white border-brand-dark"
                      : "border-brand-border text-brand-dark hover:border-brand-dark"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <div className="flex border border-brand-border shrink-0">
                <button
                  type="button"
                  aria-label="Kurangi jumlah"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-12 h-14 flex items-center justify-center hover:bg-neutral-50 active:scale-[0.98] transition-colors duration-200"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 h-14 flex items-center justify-center text-xs font-bold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Tambah jumlah"
                  onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                  className="w-12 h-14 flex items-center justify-center hover:bg-neutral-50 active:scale-[0.98] transition-colors duration-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                disabled={submitting || product.stock < 1}
                onClick={() => addToCart(false)}
                className="flex-1 rounded-full bg-brand-dark text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Memproses..." : "Tambah ke Keranjang"}
              </button>
            </div>
            <button
              type="button"
              disabled={submitting || product.stock < 1}
              onClick={() => addToCart(true)}
              className="w-full py-4 rounded-full border border-brand-dark text-brand-dark text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-dark hover:text-white active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Beli Sekarang
            </button>

          </div>

          <div className="border-t border-brand-border pt-6 space-y-3 text-xs text-brand-muted">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-brand-dark shrink-0" />
              <span>Gratis ongkir reguler untuk pembelanjaan minimal Rp 1.500.000.</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-brand-dark shrink-0" />
              <span>Garansi tukar ukuran &amp; retur 14 hari sejak barang diterima.</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
