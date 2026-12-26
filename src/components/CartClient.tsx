"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";
import type { CartItemDTO } from "@/lib/types";

export default function CartClient() {
  const [items, setItems] = useState<CartItemDTO[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadCart() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Gagal memuat keranjang.");
        return;
      }
      setItems(data.items || []);
      setSubtotal(Number(data.subtotal) || 0);
    } catch {
      setError("Terjadi kesalahan koneksi saat memuat keranjang.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function updateQty(id: number, quantity: number) {
    setError(null);
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, quantity }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Gagal memperbarui jumlah.");
      return;
    }
    setItems(data.items || []);
    setSubtotal(Number(data.subtotal) || 0);
    window.dispatchEvent(new Event("nevermind:cart-updated"));
  }

  async function removeItem(id: number) {
    setError(null);
    const res = await fetch(`/api/cart?id=${id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Gagal menghapus produk.");
      return;
    }
    setItems(data.items || []);
    setSubtotal(Number(data.subtotal) || 0);
    window.dispatchEvent(new Event("nevermind:cart-updated"));
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (loading) {
    return (
      <div className="py-20 text-center text-xs uppercase tracking-widest text-brand-muted">
        Memuat keranjang belanja...
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="border border-brand-border bg-brand-card/40 px-6 py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-brand-muted mx-auto mb-5" />
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight mb-3">
          Keranjang Anda Kosong
        </h2>
        <p className="text-sm text-brand-muted max-w-md mx-auto mb-8">
          Keranjang belanja Anda tersimpan otomatis pada akun Anda di Neon DB. Mulai jelajahi katalog untuk menambahkan produk.
        </p>
        <Link
          href="/catalog"
          className="inline-flex rounded-full bg-brand-dark px-9 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 active:scale-[0.98] transition-colors duration-200"
        >
          Jelajahi Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {error && (
        <div role="alert" className="lg:col-span-12 border border-red-700 bg-red-50 p-4 text-xs text-red-800">
          {error}
        </div>
      )}
      <div className="lg:col-span-8 space-y-6">
        <div className="border border-brand-border bg-brand-card/50 p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider mb-2">
            {remaining === 0
              ? "Selamat! Pesanan Anda memenuhi syarat gratis ongkir reguler."
              : `Tambah ${formatPrice(remaining)} lagi untuk gratis ongkir reguler`}
          </p>
          <div className="h-1.5 w-full bg-brand-border overflow-hidden">
            <div className="h-full bg-brand-dark transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="border border-brand-border divide-y divide-brand-border bg-white">
          {items.map((item) => (
            <article key={item.id} className="p-5 sm:p-6 flex gap-5">
              <Link href={`/products/${item.slug}`} className="w-24 h-24 shrink-0 border border-brand-border bg-white overflow-hidden">
                <img src={item.image_url} alt={item.name} width={96} height={96} className="w-full h-full object-cover" />
              </Link>
              <div className="min-w-0 flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <Link href={`/products/${item.slug}`} className="text-xs font-extrabold uppercase tracking-wider hover:underline block truncate">
                      {item.name}
                    </Link>
                    <p className="text-[11px] text-brand-muted uppercase mt-1">
                      Ukuran {item.size} · {item.color}
                    </p>
                  </div>
                  <p className="text-sm font-extrabold tabular-nums shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center border border-brand-border">
                    <button
                      type="button"
                      aria-label={`Kurangi ${item.name}`}
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-neutral-50 active:scale-[0.98] transition-colors duration-200"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Tambah ${item.name}`}
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-neutral-50 active:scale-[0.98] transition-colors duration-200"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-muted hover:text-red-700 active:scale-[0.98] transition-colors duration-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4 border border-brand-border bg-white p-6 sm:p-8 lg:sticky lg:top-[92px] space-y-5">
        <h2 className="font-display font-extrabold text-base uppercase tracking-widest border-b border-brand-border pb-4">
          Ringkasan Keranjang
        </h2>
        <div className="flex justify-between text-xs">
          <span className="text-brand-muted uppercase font-medium">Subtotal</span>
          <span className="font-extrabold tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-brand-muted uppercase font-medium">Estimasi Ongkir</span>
          <span className="font-bold">{remaining === 0 ? "GRATIS" : "Dihitung di checkout"}</span>
        </div>
        <div className="border-t border-brand-border pt-4 flex items-baseline justify-between">
          <span className="text-xs font-extrabold uppercase tracking-widest">Total</span>
          <span className="text-2xl font-extrabold tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <Link
          href="/checkout"
          className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 active:scale-[0.98] transition-colors duration-200"
        >
          Lanjut ke Pembayaran
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </aside>
    </div>
  );
}
