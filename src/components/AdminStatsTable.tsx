"use client";

import { useEffect, useState } from "react";
import { RefreshCw, ShieldCheck, ShoppingBag, Users } from "lucide-react";
import { formatDate, formatPrice } from "@/lib/format";

interface AdminStats {
  recentUsers: { id: string; name: string; email: string; role: string; createdAt: string }[];
  activeSessions: { userId: string; token: string; expiresAt: string; ipAddress: string }[];
  roleCounts: { role: string; total: number }[];
  recentOrders: {
    id: number;
    order_code: string;
    status: string;
    shipping_name: string;
    shipping_email: string;
    payment_method: string;
    payment_status: string;
    total: number;
    created_at: string;
  }[];
  productStocks: { id: number; name: string; stock: number }[];
}

const STATUS_SEQUENCE = ["MENUNGGU", "DIPROSES", "DIKIRIM", "SELESAI"] as const;
const STATUS_LABELS: Record<(typeof STATUS_SEQUENCE)[number], string> = {
  MENUNGGU: "Menunggu",
  DIPROSES: "Diproses",
  DIKIRIM: "Dikirim",
  SELESAI: "Selesai",
};

const PAYMENT_LABELS: Record<string, string> = {
  MENUNGGU_PEMBAYARAN: "Menunggu Pembayaran",
  LUNAS: "Lunas",
};

export default function AdminStatsTable() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function loadStats() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/stats", { cache: "no-store" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || `Error ${res.status}`);
        return;
      }
      setStats(await res.json());
    } catch {
      setError("Gagal memuat statistik live dari Neon DB.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  async function updateOrderStatus(id: number, status: string) {
    setActionError(null);
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      await loadStats();
      return;
    }
    const data = await res.json().catch(() => ({}));
    setActionError(data.error || "Gagal memperbarui status pesanan.");
  }

  const totalAdmin = stats?.roleCounts.find((r) => r.role === "admin")?.total ?? 0;
  const totalUser = stats?.roleCounts.find((r) => r.role === "user")?.total ?? 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-brand-muted">Data diambil langsung dari Neon PostgreSQL melalui endpoint terproteksi <code className="bg-brand-card px-1.5 py-0.5">/api/admin/stats</code>.</p>
        <button
          type="button"
          onClick={loadStats}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-brand-dark px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Data
        </button>
      </div>

      {error && (
        <div role="alert" className="border border-red-700 bg-red-50 p-4 text-xs text-red-800">
          {error}
        </div>
      )}
      {actionError && (
        <div role="alert" className="border border-red-700 bg-red-50 p-4 text-xs text-red-800">
          {actionError}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <article className="border border-brand-border bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">User Biasa</span>
            <Users className="w-4 h-4 text-brand-dark" />
          </div>
          <p className="text-3xl font-extrabold tabular-nums">{totalUser}</p>
        </article>
        <article className="border border-brand-border bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">Admin</span>
            <ShieldCheck className="w-4 h-4 text-brand-dark" />
          </div>
          <p className="text-3xl font-extrabold tabular-nums">{totalAdmin}</p>
        </article>
        <article className="border border-brand-border bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">Session Aktif</span>
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold tabular-nums">{stats?.activeSessions.length ?? 0}</p>
        </article>
        <article className="border border-brand-border bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">Pesanan Terbaru</span>
            <ShoppingBag className="w-4 h-4 text-brand-dark" />
          </div>
          <p className="text-3xl font-extrabold tabular-nums">{stats?.recentOrders.length ?? 0}</p>
        </article>
      </div>

      {/* Recent Users */}
      <section className="border border-brand-border bg-white overflow-hidden">
        <div className="border-b border-brand-border px-6 py-4 bg-brand-card/40">
          <h2 className="font-display font-extrabold text-sm uppercase tracking-widest">Pengguna Terbaru</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                <th className="px-6 py-3.5">ID</th>
                <th className="px-6 py-3.5">Nama</th>
                <th className="px-6 py-3.5">Email</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Terdaftar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {(stats?.recentUsers ?? []).map((u) => (
                <tr key={u.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3.5 font-mono text-[11px] text-brand-muted">{u.id.slice(0, 12)}…</td>
                  <td className="px-6 py-3.5 font-bold">{u.name}</td>
                  <td className="px-6 py-3.5">{u.email}</td>
                  <td className="px-6 py-3.5">
                    <span className={`px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest border ${
                      u.role === "admin" ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-card text-brand-dark border-brand-border"
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-brand-muted whitespace-nowrap">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
              {!loading && !stats?.recentUsers.length && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-brand-muted">Belum ada pengguna terdaftar.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Active Sessions */}
      <section className="border border-brand-border bg-white overflow-hidden">
        <div className="border-b border-brand-border px-6 py-4 bg-brand-card/40">
          <h2 className="font-display font-extrabold text-sm uppercase tracking-widest">Session Aktif</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                <th className="px-6 py-3.5">User ID</th>
                <th className="px-6 py-3.5">Token (Masked)</th>
                <th className="px-6 py-3.5">Kedaluwarsa</th>
                <th className="px-6 py-3.5">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {(stats?.activeSessions ?? []).map((s, idx) => (
                <tr key={`${s.userId}-${idx}`} className="hover:bg-neutral-50">
                  <td className="px-6 py-3.5 font-mono text-[11px]">{s.userId.slice(0, 12)}…</td>
                  <td className="px-6 py-3.5 font-mono text-[11px] text-brand-muted">{s.token}</td>
                  <td className="px-6 py-3.5 whitespace-nowrap">{formatDate(s.expiresAt)}</td>
                  <td className="px-6 py-3.5 font-mono text-[11px]">{s.ipAddress}</td>
                </tr>
              ))}
              {!loading && !stats?.activeSessions.length && (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-brand-muted">Belum ada session aktif.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="border border-brand-border bg-white overflow-hidden">
        <div className="border-b border-brand-border px-6 py-4 bg-brand-card/40">
          <h2 className="font-display font-extrabold text-sm uppercase tracking-widest">Pesanan Pelanggan</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                <th className="px-6 py-3.5">Kode Order</th>
                <th className="px-6 py-3.5">Pelanggan</th>
                <th className="px-6 py-3.5">Metode</th>
                <th className="px-6 py-3.5">Pembayaran</th>
                <th className="px-6 py-3.5">Total</th>
                <th className="px-6 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {(stats?.recentOrders ?? []).map((o) => (
                <tr key={o.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3.5 font-mono font-bold">{o.order_code}</td>
                  <td className="px-6 py-3.5">
                    <p className="font-bold">{o.shipping_name}</p>
                    <p className="text-[10px] text-brand-muted">{o.shipping_email}</p>
                  </td>
                  <td className="px-6 py-3.5">{o.payment_method}</td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`border px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider ${
                        o.payment_status === "LUNAS"
                          ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                          : "border-red-300 bg-red-50 text-red-700"
                      }`}
                    >
                      {PAYMENT_LABELS[o.payment_status] ?? o.payment_status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 font-bold tabular-nums">{formatPrice(o.total)}</td>
                  <td className="px-6 py-3.5">
                    {STATUS_SEQUENCE.includes(o.status as (typeof STATUS_SEQUENCE)[number]) ? (
                      (() => {
                        const currentIndex = STATUS_SEQUENCE.indexOf(
                          o.status as (typeof STATUS_SEQUENCE)[number]
                        );
                        const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
                        const blocked =
                          o.status === "MENUNGGU" &&
                          nextStatus === "DIPROSES" &&
                          o.payment_status !== "LUNAS";
                        return (
                          <button
                            type="button"
                            disabled={!nextStatus || blocked}
                            onClick={() => nextStatus && updateOrderStatus(o.id, nextStatus)}
                            className="border border-brand-dark px-3 py-2 text-[10px] font-bold uppercase tracking-wider hover:bg-brand-dark hover:text-white active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {blocked
                              ? "Menunggu Pembayaran"
                              : `${STATUS_LABELS[o.status as (typeof STATUS_SEQUENCE)[number]]}${
                                  nextStatus ? ` -> ${STATUS_LABELS[nextStatus]}` : " - Selesai"
                                }`}
                          </button>
                        );
                      })()
                    ) : (
                      <span>{o.status}</span>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && !stats?.recentOrders.length && (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-brand-muted">Belum ada pesanan masuk.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border border-brand-border bg-white overflow-hidden">
        <div className="border-b border-brand-border px-6 py-4 bg-brand-card/40">
          <h2 className="font-display font-extrabold text-sm uppercase tracking-widest">Stok Produk Aktual</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                <th className="px-6 py-3.5">Produk</th>
                <th className="px-6 py-3.5">Stok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {(stats?.productStocks ?? []).map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-3.5 font-bold">{p.name}</td>
                  <td className="px-6 py-3.5 tabular-nums">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
