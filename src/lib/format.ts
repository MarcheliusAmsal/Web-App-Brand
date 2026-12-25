export function formatPrice(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(Number(value) || 0));
}

export function formatDate(value: string | Date): string {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function maskToken(token: string): string {
  if (!token || token.length < 10) return "••••••";
  return `${token.slice(0, 6)}••••${token.slice(-4)}`;
}

export const FREE_SHIPPING_THRESHOLD = 1500000;

export const SHIPPING_RATES: Record<string, { label: string; desc: string; price: number }> = {
  regular: { label: "Reguler (JNE / SiCepat)", desc: "Estimasi tiba 2–4 hari kerja", price: 25000 },
  express: { label: "Ekspres Next-Day", desc: "Estimasi tiba 1 hari kerja (kota besar)", price: 45000 },
  instant: { label: "Instant Kurir Surabaya", desc: "Tiba di hari yang sama (order sebelum 15.00 WIB)", price: 35000 },
};

export const PROMO_CODES: Record<string, { type: "percent" | "fixed" | "freeship"; value: number; minSubtotal?: number; label: string }> = {
  NEVERMIND10: { type: "percent", value: 10, label: "Diskon 10% (NEVERMIND10)" },
  SUB2026: { type: "fixed", value: 100000, minSubtotal: 1000000, label: "Potongan Rp 100.000 (SUB2026)" },
  FREESHIP: { type: "freeship", value: 0, label: "Gratis Ongkir Reguler (FREESHIP)" },
};

export const CATEGORY_LABELS: Record<string, string> = {
  jackets: "Jackets",
  footwear: "Footwear",
  denim: "Denim",
};
