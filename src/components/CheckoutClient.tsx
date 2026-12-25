"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Copy, CreditCard, Landmark, Printer, QrCode, Smartphone } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, formatPrice, PROMO_CODES, SHIPPING_RATES } from "@/lib/format";
import type { CartItemDTO } from "@/lib/types";

interface CheckoutClientProps {
  userName: string;
  userEmail: string;
}

interface OrderResult {
  order_code: string;
  status: string;
  payment_method: string;
  payment_ref: string | null;
  subtotal: number;
  discount: number;
  shipping_cost: number;
  total: number;
}

export default function CheckoutClient({ userName, userEmail }: CheckoutClientProps) {
  const [items, setItems] = useState<CartItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<OrderResult | null>(null);

  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [notes, setNotes] = useState("");
  const [shippingMethod, setShippingMethod] = useState("regular");
  const [paymentMethod, setPaymentMethod] = useState("qris");
  const [vaBank, setVaBank] = useState("BCA");
  const [ewalletProvider, setEwalletProvider] = useState("GoPay");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/cart", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .finally(() => setLoading(false));
  }, []);

  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  let shippingCost = SHIPPING_RATES[shippingMethod]?.price ?? 25000;
  if (subtotal >= FREE_SHIPPING_THRESHOLD && shippingMethod === "regular") shippingCost = 0;

  let discount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const promo = PROMO_CODES[appliedPromo];
    if (promo.type === "percent") discount = Math.round(subtotal * (promo.value / 100));
    else if (promo.type === "fixed" && subtotal >= (promo.minSubtotal || 0)) discount = promo.value;
    else if (promo.type === "freeship" && shippingMethod === "regular") shippingCost = 0;
  }

  const total = Math.max(0, subtotal - discount + shippingCost);

  function handleApplyPromo(raw: string) {
    const code = raw.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!promo) {
      setAppliedPromo(null);
      setPromoMsg({ ok: false, text: `Kode "${code}" tidak valid.` });
      return;
    }
    if (promo.minSubtotal && subtotal < promo.minSubtotal) {
      setAppliedPromo(null);
      setPromoMsg({ ok: false, text: `Minimal belanja ${formatPrice(promo.minSubtotal)}.` });
      return;
    }
    setPromoInput(code);
    setAppliedPromo(code);
    setPromoMsg({ ok: true, text: `Diterapkan: ${promo.label}` });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          address,
          city,
          postal,
          notes,
          shippingMethod,
          paymentMethod,
          vaBank,
          ewalletProvider,
          promoCode: appliedPromo,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memproses pesanan.");
        return;
      }
      setOrderResult(data.order);
      window.dispatchEvent(new Event("nevermind:cart-updated"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Terjadi kesalahan koneksi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="py-20 text-center text-xs uppercase tracking-widest text-brand-muted">Memuat checkout...</div>;
  }

  if (orderResult) {
    return (
      <section className="max-w-2xl mx-auto border border-brand-dark bg-white">
        <div className="bg-brand-dark text-white p-8 sm:p-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-display font-extrabold text-lg tracking-[0.2em] uppercase">NEVERMIND</span>
            <span className="border border-white/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
              {orderResult.status === "PAID" ? "Pembayaran Berhasil" : "Menunggu Pembayaran"}
            </span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight">
              Pesanan Berhasil Dibuat
            </h2>
          </div>
          <p className="text-xs text-neutral-300">Pesanan tersimpan di Neon PostgreSQL untuk akun {email}.</p>
        </div>

        <div className="p-8 sm:p-10 space-y-6">
          <div className="grid grid-cols-2 gap-6 border-b border-brand-border pb-6 text-xs">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Kode Pesanan</span>
              <span className="font-mono font-extrabold">{orderResult.order_code}</span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Metode Pembayaran</span>
              <span className="font-bold">{orderResult.payment_method}</span>
            </div>
          </div>

          {orderResult.payment_ref && (
            <div className="border border-brand-border bg-brand-card/60 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-1">Kode Referensi / VA</p>
                <p className="font-mono text-lg font-extrabold">{orderResult.payment_ref}</p>
              </div>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(orderResult.payment_ref || "")}
                className="inline-flex items-center gap-1.5 border border-brand-dark bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white"
              >
                <Copy className="w-3.5 h-3.5" />
                Salin
              </button>
            </div>
          )}

          <div className="space-y-2 text-xs border-b border-brand-border pb-6">
            <div className="flex justify-between"><span className="text-brand-muted">Subtotal</span><span className="font-bold">{formatPrice(orderResult.subtotal)}</span></div>
            {orderResult.discount > 0 && (
              <div className="flex justify-between text-emerald-700"><span>Diskon</span><span className="font-bold">−{formatPrice(orderResult.discount)}</span></div>
            )}
            <div className="flex justify-between"><span className="text-brand-muted">Ongkos Kirim</span><span className="font-bold">{orderResult.shipping_cost === 0 ? "GRATIS" : formatPrice(orderResult.shipping_cost)}</span></div>
            <div className="flex justify-between text-base font-extrabold pt-2 border-t border-brand-border"><span>Total</span><span>{formatPrice(orderResult.total)}</span></div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-brand-dark px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak Struk
            </button>
            <Link
              href="/orders"
              className="rounded-full bg-brand-dark px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-neutral-800"
            >
              Lihat Riwayat Pesanan
            </Link>
            <Link
              href="/catalog"
              className="rounded-full border border-brand-border px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:border-brand-dark"
            >
              Belanja Lagi
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!items.length) {
    return (
      <div className="border border-brand-border bg-brand-card/40 px-6 py-20 text-center">
        <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight mb-3">Keranjang Anda Kosong</h2>
        <p className="text-sm text-brand-muted mb-7">Tambahkan produk sebelum melanjutkan ke pembayaran.</p>
        <Link href="/catalog" className="inline-flex rounded-full bg-brand-dark px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
          Jelajahi Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <form id="checkout-form" onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
        {error && (
          <div role="alert" className="border border-red-700 bg-red-50 p-4 text-xs text-red-800">
            {error}
          </div>
        )}

        <section className="border border-brand-border bg-white p-6 sm:p-8 space-y-5">
          <h2 className="font-display font-extrabold text-xl uppercase tracking-tight border-b border-brand-border pb-4">
            01 · Data Penerima &amp; Alamat
          </h2>
          <div>
            <label htmlFor="ship-name" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Nama Lengkap *</label>
            <input id="ship-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="ship-email" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Email *</label>
              <input id="ship-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
            </div>
            <div>
              <label htmlFor="ship-phone" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Telepon / WhatsApp *</label>
              <input id="ship-phone" type="tel" required autoComplete="tel" placeholder="0812 3456 7890" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
            </div>
          </div>
          <div>
            <label htmlFor="ship-address" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Alamat Lengkap *</label>
            <textarea id="ship-address" rows={3} required autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Jl. Studio NVM No. 42, Genteng" className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="ship-city" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Kota / Provinsi *</label>
              <input id="ship-city" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Surabaya, Jawa Timur" className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
            </div>
            <div>
              <label htmlFor="ship-postal" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Kode Pos</label>
              <input id="ship-postal" inputMode="numeric" value={postal} onChange={(e) => setPostal(e.target.value)} placeholder="60275" className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
            </div>
          </div>
          <div>
            <label htmlFor="ship-notes" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">Catatan Kurir</label>
            <input id="ship-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Opsional" className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" />
          </div>
        </section>

        <section className="border border-brand-border bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-extrabold text-xl uppercase tracking-tight border-b border-brand-border pb-4">
            02 · Metode Pengiriman
          </h2>
          {Object.entries(SHIPPING_RATES).map(([key, info]) => (
            <label key={key} className={`flex items-center justify-between gap-4 border p-4 cursor-pointer transition-colors ${shippingMethod === key ? "border-brand-dark bg-brand-card/60" : "border-brand-border hover:border-brand-dark"}`}>
              <span className="flex items-center gap-3">
                <input type="radio" name="shipping" value={key} checked={shippingMethod === key} onChange={() => setShippingMethod(key)} className="accent-[#1C1C1E]" />
                <span>
                  <span className="block text-xs font-extrabold uppercase">{info.label}</span>
                  <span className="block text-[11px] text-brand-muted">{info.desc}</span>
                </span>
              </span>
              <span className="text-xs font-extrabold shrink-0">
                {key === "regular" && subtotal >= FREE_SHIPPING_THRESHOLD ? "GRATIS" : formatPrice(info.price)}
              </span>
            </label>
          ))}
        </section>

        <section className="border border-brand-border bg-white p-6 sm:p-8 space-y-5">
          <h2 className="font-display font-extrabold text-xl uppercase tracking-tight border-b border-brand-border pb-4">
            03 · Metode Pembayaran
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: "qris", label: "QRIS Instan", sub: "Semua bank & e-wallet", Icon: QrCode },
              { id: "va", label: "Virtual Account", sub: "BCA, Mandiri, BNI, BRI", Icon: Landmark },
              { id: "ewallet", label: "E-Wallet", sub: "GoPay, OVO, DANA", Icon: Smartphone },
              { id: "card", label: "Kartu Kredit / Debit", sub: "Simulasi lunas instan", Icon: CreditCard },
            ].map(({ id, label, sub, Icon }) => (
              <label key={id} className={`flex items-center gap-3 border p-4 cursor-pointer transition-colors ${paymentMethod === id ? "border-brand-dark bg-brand-card/60" : "border-brand-border hover:border-brand-dark"}`}>
                <input type="radio" name="payment" value={id} checked={paymentMethod === id} onChange={() => setPaymentMethod(id)} className="accent-[#1C1C1E]" />
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-extrabold uppercase">{label}</span>
                  <span className="block text-[11px] text-brand-muted">{sub}</span>
                </div>
                <Icon className="w-5 h-5 shrink-0" />
              </label>
            ))}
          </div>

          {paymentMethod === "va" && (
            <div className="grid grid-cols-4 gap-2 pt-2">
              {["BCA", "Mandiri", "BNI", "BRI"].map((b) => (
                <button key={b} type="button" onClick={() => setVaBank(b)} className={`border py-2.5 text-xs font-extrabold uppercase ${vaBank === b ? "bg-brand-dark text-white border-brand-dark" : "border-brand-border"}`}>
                  {b}
                </button>
              ))}
            </div>
          )}

          {paymentMethod === "ewallet" && (
            <div className="grid grid-cols-4 gap-2 pt-2">
              {["GoPay", "OVO", "DANA", "ShopeePay"].map((w) => (
                <button key={w} type="button" onClick={() => setEwalletProvider(w)} className={`border py-2.5 text-[10px] font-extrabold uppercase ${ewalletProvider === w ? "bg-brand-dark text-white border-brand-dark" : "border-brand-border"}`}>
                  {w}
                </button>
              ))}
            </div>
          )}
        </section>
      </form>

      <aside className="lg:col-span-5 lg:sticky lg:top-[92px] border border-brand-border bg-white">
        <div className="border-b border-brand-border px-6 py-4 bg-brand-card/40 flex justify-between items-center">
          <h2 className="font-display font-extrabold text-sm uppercase tracking-widest">Ringkasan Pesanan</h2>
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">{items.reduce((s, i) => s + i.quantity, 0)} item</span>
        </div>

        <div className="divide-y divide-brand-border px-6 max-h-72 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 py-4">
              <img src={item.image_url} alt={item.name} className="w-16 h-16 border border-brand-border object-cover shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase truncate">{item.name}</p>
                <p className="text-[10px] text-brand-muted uppercase">Ukuran {item.size} · Qty {item.quantity}</p>
                <p className="text-xs font-extrabold mt-1 tabular-nums">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-brand-border px-6 py-5 space-y-2.5">
          <label htmlFor="promo-code" className="block text-[10px] font-extrabold uppercase tracking-widest">Kode Promo</label>
          <div className="flex gap-2">
            <input id="promo-code" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="NEVERMIND10" className="flex-1 border border-neutral-300 px-3 py-2.5 text-xs uppercase focus:border-brand-dark focus:outline-none" />
            <button type="button" onClick={() => handleApplyPromo(promoInput)} className="bg-brand-dark text-white px-4 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800">
              Pakai
            </button>
          </div>
          {promoMsg && <p className={`text-[11px] font-semibold ${promoMsg.ok ? "text-emerald-700" : "text-red-700"}`}>{promoMsg.text}</p>}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["NEVERMIND10", "FREESHIP", "SUB2026"].map((c) => (
              <button key={c} type="button" onClick={() => handleApplyPromo(c)} className="border border-brand-border px-2 py-1 text-[9px] font-bold uppercase tracking-wider hover:border-brand-dark">
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-brand-border px-6 py-5 space-y-2.5 text-xs">
          <div className="flex justify-between"><span className="text-brand-muted uppercase">Subtotal</span><span className="font-bold tabular-nums">{formatPrice(subtotal)}</span></div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-700"><span className="uppercase">Diskon ({appliedPromo})</span><span className="font-bold tabular-nums">−{formatPrice(discount)}</span></div>
          )}
          <div className="flex justify-between"><span className="text-brand-muted uppercase">Ongkos Kirim</span><span className="font-bold">{shippingCost === 0 ? "GRATIS" : formatPrice(shippingCost)}</span></div>
          <div className="border-t border-brand-border pt-3 flex items-baseline justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest">Total</span>
            <span className="text-2xl font-extrabold tabular-nums">{formatPrice(total)}</span>
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            type="submit"
            form="checkout-form"
            disabled={submitting}
            className="w-full rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors disabled:opacity-60"
          >
            {submitting ? "Memproses Pesanan..." : `Bayar ${formatPrice(total)}`}
          </button>
        </div>
      </aside>
    </div>
  );
}
