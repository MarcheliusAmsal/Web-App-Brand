import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { requireAdmin } from "@/lib/session";
import AdminStatsTable from "@/components/AdminStatsTable";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin",
};

export default async function AdminPage() {
  const session = await requireAdmin();

  return (
    <main className="bg-[#F7F7F8] flex-1">
      <section className="bg-white border-b border-brand-border py-12 px-5 sm:px-10 md:px-14">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 border border-brand-dark px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Role: Admin ({session.user.email})
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight">
              Dashboard Admin
            </h1>
          </div>
          <p className="text-xs text-brand-muted max-w-sm">
            Panel statistik pengguna, session aktif, dan pesanan pelanggan langsung dari Neon PostgreSQL.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 py-10">
        <AdminStatsTable />
      </section>
    </main>
  );
}
