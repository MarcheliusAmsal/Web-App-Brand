import Link from "next/link";
import { getServerSession } from "@/lib/session";

export default async function Footer() {
  const session = await getServerSession();
  const isAdmin = session?.user.role === "admin";

  return (
    <footer className="bg-white border-t border-brand-border py-20 px-6 sm:px-10 md:px-20 mt-auto">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-display font-extrabold text-2xl tracking-[0.18em] text-brand-dark uppercase block mb-6"
            >
              NEVERMIND
            </Link>
            <p className="text-xs text-brand-muted leading-loose">
              Mendefinisikan ulang pakaian fungsional dengan pendekatan minimalis arsitektural. Dibuat dengan presisi untuk mobilitas urban.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-14 gap-y-10">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-dark">Belanja</span>
              <Link href="/catalog" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Katalog</Link>
              <Link href="/catalog?category=jackets" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Jackets</Link>
              <Link href="/catalog?category=footwear" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Footwear</Link>
              <Link href="/catalog?category=denim" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Denim</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-dark">Bantuan</span>
              <Link href="/contact#faq" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Pengiriman</Link>
              <Link href="/contact#faq" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Retur</Link>
              <Link href="/contact#faq" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">FAQ</Link>
              {!isAdmin && (
                <Link href="/orders" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Riwayat Pesanan</Link>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-dark">Brand</span>
              <Link href="/arsitektural" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Arsitektural</Link>
              <Link href="/about" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Tentang Kami</Link>
              <Link href="/contact" className="text-[11px] font-semibold uppercase text-brand-muted hover:text-brand-dark transition-colors">Kontak</Link>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-brand-muted uppercase tracking-[0.2em]">
            © 2026 NEVERMIND INDONESIA. SELURUH HAK CIPTA DILINDUNGI.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-brand-dark">
            <Link href="/contact#faq" className="hover:text-brand-muted transition-colors">Kebijakan Privasi</Link>
            <Link href="/contact#faq" className="hover:text-brand-muted transition-colors">Syarat &amp; Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
