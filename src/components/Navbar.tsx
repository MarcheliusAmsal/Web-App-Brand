"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, LogOut, Menu, Search, ShieldCheck, ShoppingBag, User, X } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const user = session?.user as { name: string; email: string; role?: string } | undefined;
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    let active = true;
    async function loadCartCount() {
      if (!session?.user) {
        if (active) setCartCount(0);
        return;
      }
      try {
        const res = await fetch("/api/cart", { cache: "no-store" });
        if (res.ok && active) {
          const data = await res.json();
          setCartCount(Number(data.count) || 0);
        }
      } catch {
        /* ignore */
      }
    }
    loadCartCount();
    const onCartUpdate = () => loadCartCount();
    window.addEventListener("nevermind:cart-updated", onCartUpdate);
    return () => {
      active = false;
      window.removeEventListener("nevermind:cart-updated", onCartUpdate);
    };
  }, [session?.user]);

  useEffect(() => {
    setMobileOpen(false);
    setFaqOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  }

  async function handleSignOut() {
    await signOut();
    setCartCount(0);
    setUserMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  const navLinkClass = (href: string) =>
    `h-full flex items-center px-6 xl:px-8 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
      pathname === href
        ? "bg-neutral-50 text-brand-dark border-b-2 border-brand-dark"
        : "text-brand-dark hover:bg-neutral-50"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-border">
      <div className="flex items-stretch justify-between h-[68px]">
        <div className="flex items-center px-5 sm:px-8 border-r border-brand-border shrink-0">
          <Link
            href="/"
            className="font-display font-extrabold text-base sm:text-xl tracking-[0.18em] text-brand-dark uppercase whitespace-nowrap"
          >
            NEVERMIND
          </Link>
        </div>

        <nav className="hidden lg:flex items-center divide-x divide-brand-border flex-1">
          <Link href="/catalog" className={navLinkClass("/catalog")}>
            Katalog
          </Link>
          <Link href="/arsitektural" className={navLinkClass("/arsitektural")}>
            Arsitektural
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            Tentang Kami
          </Link>
          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setFaqOpen(true)}
            onMouseLeave={() => setFaqOpen(false)}
          >
            <button
              type="button"
              onClick={() => setFaqOpen((v) => !v)}
              aria-expanded={faqOpen}
              className="h-full flex items-center gap-1.5 px-6 xl:px-8 text-[11px] font-semibold tracking-[0.08em] uppercase text-brand-dark hover:bg-neutral-50 transition-colors"
            >
              <span>FAQ</span>
              <ChevronDown className={`w-3.5 h-3.5 text-brand-muted transition-transform ${faqOpen ? "rotate-180" : ""}`} />
            </button>
            {faqOpen && (
              <div className="absolute top-[68px] left-0 w-56 bg-white border border-brand-border shadow-sm py-2 z-50">
                <Link href="/contact#faq" className="block px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-50">
                  Cara Memilih Ukuran
                </Link>
                <Link href="/contact#faq" className="block px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-50">
                  Estimasi Pengiriman
                </Link>
                <Link href="/contact#faq" className="block px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-50">
                  Retur &amp; Garansi
                </Link>
              </div>
            )}
          </div>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Kontak
          </Link>
        </nav>

        <div className="flex items-stretch divide-x divide-brand-border shrink-0">
          <form onSubmit={handleSearch} className="hidden xl:flex items-center px-6">
            <Search className="w-4 h-4 text-brand-muted mr-2.5 shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..."
              aria-label="Cari produk"
              className="w-36 text-xs bg-transparent text-brand-dark placeholder-brand-muted focus:outline-none"
            />
          </form>

          {!isPending && user ? (
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-expanded={userMenuOpen}
                className="h-full flex items-center gap-2 px-4 sm:px-5 text-[10px] font-bold uppercase tracking-widest text-brand-dark hover:bg-neutral-50 transition-colors"
              >
                {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
              </button>
              {userMenuOpen && (
                <div className="absolute top-[68px] right-0 w-56 bg-white border border-brand-border shadow-md py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-brand-border">
                    <p className="text-[11px] font-extrabold uppercase truncate">{user.name}</p>
                    <p className="text-[10px] text-brand-muted truncate">{user.email}</p>
                    <span className="mt-1.5 inline-block border border-brand-dark px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest">
                      {isAdmin ? "Admin" : "User"}
                    </span>
                  </div>
                  <Link href="/orders" className="block px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-50">
                    Pesanan Saya
                  </Link>
                  {isAdmin && (
                    <Link href="/admin" className="block px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-50">
                      Dashboard Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-red-700 hover:bg-red-50 border-t border-brand-border mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center px-4 sm:px-6 text-[10px] font-bold uppercase tracking-widest text-brand-dark hover:bg-neutral-50 transition-colors"
            >
              Masuk
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu navigasi"
            aria-expanded={mobileOpen}
            className="lg:hidden flex items-center justify-center w-12 hover:bg-neutral-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link
            href="/cart"
            aria-label={`Keranjang belanja (${cartCount} item)`}
            className="relative flex items-center justify-center w-14 sm:w-[72px] bg-brand-dark text-white hover:bg-neutral-800 transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            <span className="absolute top-3.5 right-3 min-w-[16px] h-4 px-1 rounded-full bg-white text-brand-dark text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-brand-border">
          <form onSubmit={handleSearch} className="flex items-center gap-2 px-5 py-3 border-b border-brand-border bg-brand-card/40">
            <Search className="w-4 h-4 text-brand-muted shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..."
              className="w-full text-base bg-transparent focus:outline-none"
            />
          </form>
          <div className="divide-y divide-brand-border text-[11px] font-bold uppercase tracking-widest">
            <Link href="/catalog" className="block px-6 py-4 hover:bg-neutral-50">Katalog</Link>
            <Link href="/arsitektural" className="block px-6 py-4 hover:bg-neutral-50">Arsitektural</Link>
            <Link href="/about" className="block px-6 py-4 hover:bg-neutral-50">Tentang Kami</Link>
            <Link href="/contact" className="block px-6 py-4 hover:bg-neutral-50">Kontak &amp; FAQ</Link>
            <Link href="/orders" className="block px-6 py-4 hover:bg-neutral-50">Pesanan Saya</Link>
            {isAdmin && <Link href="/admin" className="block px-6 py-4 hover:bg-neutral-50">Dashboard Admin</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
