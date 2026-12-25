import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import CartClient from "@/components/CartClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Keranjang Belanja",
};

export default async function CartPage() {
  const session = await requireUser("/cart");

  return (
    <main>
      <section className="bg-brand-surface border-b border-brand-border py-12 px-5 sm:px-10 md:px-14">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#4A4A4F] mb-2">
            Akun: {session.user.email}
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight">
            Keranjang Belanja
          </h1>
        </div>
      </section>
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 py-12">
        <CartClient />
      </section>
    </main>
  );
}
