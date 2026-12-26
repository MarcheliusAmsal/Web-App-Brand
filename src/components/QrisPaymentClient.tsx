"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";
import { generateQrisPayload, type PaymentStatus } from "@/lib/payment";

interface QrisPaymentClientProps {
  orderId: number;
  orderCode: string;
  total: number;
  paymentStatus: PaymentStatus;
}

function createQrisMatrix(payload: string): boolean[][] {
  const size = 29;
  const matrix = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  let seed = 0;
  for (let i = 0; i < payload.length; i += 1) {
    seed = (seed * 31 + payload.charCodeAt(i)) % 9973;
  }

  const finderOrigins = [
    [0, 0],
    [22, 0],
    [0, 22],
  ];

  for (const [originX, originY] of finderOrigins) {
    for (let y = 0; y < 7; y += 1) {
      for (let x = 0; x < 7; x += 1) {
        matrix[originY + y][originX + x] =
          x === 0 ||
          x === 6 ||
          y === 0 ||
          y === 6 ||
          (x >= 2 && x <= 4 && y >= 2 && y <= 4);
      }
    }
  }

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const insideFinder = finderOrigins.some(
        ([originX, originY]) =>
          x >= originX &&
          x < originX + 7 &&
          y >= originY &&
          y < originY + 7
      );
      if (!insideFinder) {
        matrix[y][x] = ((seed + x * 17 + y * 31) % 11) < 5;
      }
    }
  }

  return matrix;
}

function formatCountdown(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export default function QrisPaymentClient({
  orderId,
  orderCode,
  total,
  paymentStatus,
}: QrisPaymentClientProps) {
  const router = useRouter();
  const [remaining, setRemaining] = useState(15 * 60);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isPaid = paymentStatus === "LUNAS";
  const payload = useMemo(() => generateQrisPayload(orderCode, total), [orderCode, total]);
  const matrix = useMemo(() => createQrisMatrix(payload), [payload]);

  useEffect(() => {
    if (isPaid) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPaid]);

  async function confirmPayment() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/orders/${orderId}/confirm-payment`, {
        method: "POST",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Gagal memverifikasi pembayaran.");
        return;
      }
      router.push("/orders?payment=confirmed&success=1");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan koneksi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-[calc(100dvh-68px)] bg-neutral-100 px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto w-full max-w-xl">
        <section className="overflow-hidden border border-neutral-300 bg-white shadow-sm">
          <div className="bg-[#ED1C24] px-6 py-5 text-white">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight">QRIS</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                  QR Code Standar Pembayaran Nasional
                </p>
              </div>
              <div className="h-10 w-10 border-4 border-white border-r-transparent" aria-hidden="true" />
            </div>
          </div>

          <div className="border-b border-neutral-200 px-6 py-5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-neutral-500">
              Merchant
            </p>
            <p className="mt-1 text-sm font-extrabold uppercase">NEVERMIND INDONESIA</p>
            <p className="mt-1 text-[10px] font-semibold text-neutral-500">
              NMID: ID0000000000000
            </p>
          </div>

          <div className="px-6 py-6">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-500">
                  Kode Pesanan
                </p>
                <p className="mt-1 font-mono text-sm font-bold">{orderCode}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-500">
                  Total Tagihan
                </p>
                <p className="mt-1 text-xl font-extrabold tabular-nums">{formatPrice(total)}</p>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[300px] border-2 border-[#ED1C24] bg-white p-4">
              <svg
                viewBox="0 0 29 29"
                role="img"
                aria-label="Pola QRIS"
                className="block h-auto w-full"
                shapeRendering="crispEdges"
              >
                <rect width="29" height="29" fill="#FFFFFF" />
                {matrix.flatMap((row, y) =>
                  row.map((filled, x) =>
                    filled ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#000000" /> : null
                  )
                )}
              </svg>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 border-y border-neutral-200 py-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-500">
                Batas Waktu
              </span>
              <span aria-live="polite" className="font-mono text-lg font-extrabold text-[#DC2626]">
                {isPaid ? "LUNAS" : formatCountdown(remaining)}
              </span>
            </div>

            <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              GoPay · OVO · DANA · ShopeePay · Mobile Banking
            </p>

            {error && (
              <div role="alert" className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={submitting || isPaid}
            onClick={confirmPayment}
            className="flex-1 rounded-full bg-[#ED1C24] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white hover:bg-[#DC2626] active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPaid ? "Pembayaran Lunas" : submitting ? "Memverifikasi..." : "Pembayaran Selesai"}
          </button>
          <Link
            href="/orders"
            className="flex-1 rounded-full border border-brand-dark px-6 py-4 text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-dark hover:bg-brand-dark hover:text-white active:scale-[0.98] transition-colors duration-200"
          >
            Lihat Riwayat Pesanan
          </Link>
        </div>
      </div>
    </main>
  );
}
