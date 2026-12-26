export type PaymentStatus = "MENUNGGU_PEMBAYARAN" | "LUNAS";

export function generateQrisPayload(orderCode: string, amount: number): string {
  const normalizedAmount = Math.max(0, Math.round(amount));
  return `NEVERMIND-SIMULASI|${orderCode}|${normalizedAmount}`;
}
