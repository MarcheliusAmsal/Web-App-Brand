"use client";

import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";

const FAQS = [
  {
    q: "Bagaimana cara memesan produk NEVERMIND?",
    a: "Daftar atau login ke akun Anda, pilih produk dan ukuran yang diinginkan, tambahkan ke keranjang, lalu selesaikan pembayaran melalui QRIS, Virtual Account, E-Wallet, atau Kartu Kredit/Debit.",
  },
  {
    q: "Bagaimana cara memilih ukuran yang tepat?",
    a: "Bandingkan ukuran tubuh Anda dengan panduan ukuran pada masing-masing kategori (S/M/L/XL untuk jackets, 39–44 untuk footwear, 28–34 untuk denim).",
  },
  {
    q: "Berapa lama estimasi pengiriman?",
    a: "Pesanan diproses dalam 1–2 hari kerja. Pengiriman reguler memerlukan 2–4 hari kerja dan gratis otomatis untuk pembelanjaan minimal Rp 1.500.000.",
  },
  {
    q: "Bagaimana kebijakan retur dan tukar ukuran?",
    a: "Anda dapat mengajukan penukaran ukuran atau retur dalam 14 hari sejak paket diterima selama kondisi produk belum dipakai dan tag masih lengkap.",
  },
];

export default function ContactClient() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <>
      <section className="px-6 sm:px-10 md:px-20 py-20 bg-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-10">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1.5">Nama Lengkap *</label>
                  <input id="c-name" required className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" placeholder="Nadia Pratama" />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1.5">Email *</label>
                  <input id="c-email" type="email" required className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" placeholder="nama@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1.5">Pesan Anda *</label>
                <textarea id="c-msg" rows={5} required className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none" placeholder="Bagaimana kami bisa membantu Anda?" />
              </div>
              <button type="submit" className="rounded-full bg-brand-dark px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 active:scale-[0.98] transition-colors duration-200">
                Kirim Pesan
              </button>
              {sent && (
                <p role="status" className="text-xs font-bold text-emerald-700">
                  Terima kasih! Pesan Anda telah kami terima dan akan segera dibalas.
                </p>
              )}
            </form>
          </div>

          <div className="flex flex-col justify-between gap-10">
            <div>
              <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-10">Lokasi Studio</h2>
              <div className="bg-brand-dark text-white p-8 aspect-video flex flex-col justify-between mb-6">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">
                  <span>Flagship Studio</span>
                  <span>SUB / ID</span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-2xl uppercase">Genteng, Surabaya</p>
                    <p className="font-mono text-[11px] text-neutral-400 mt-1">-7.2575° S, 112.7521° E</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Genteng,Surabaya,Indonesia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-colors shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Peta
                  </a>
                </div>
              </div>
              <p className="text-sm font-medium leading-relaxed">
                Jl. Studio NVM No. 42, Genteng — Surabaya, 60275, Indonesia
              </p>
              <p className="text-xs text-brand-muted mt-1">Senin – Jumat: 09:00 – 18:00 WIB</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-6 sm:px-10 md:px-20 bg-brand-surface border-t border-brand-border">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#4A4A4F] block mb-3">FAQ</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">Pertanyaan Umum</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q} className="bg-white border border-brand-border">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-neutral-50 active:scale-[0.99] transition-colors duration-200"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest pr-4">{item.q}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="px-6 pb-6 text-sm text-brand-muted leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
