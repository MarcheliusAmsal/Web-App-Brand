"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "register") {
        const res = await signUp.email({ name: name.trim(), email: email.trim(), password });
        if (res.error) {
          setError(res.error.message || "Gagal membuat akun.");
          return;
        }
      } else {
        const res = await signIn.email({ email: email.trim(), password });
        if (res.error) {
          setError(res.error.message || "Email atau password salah.");
          return;
        }
      }

      window.dispatchEvent(new Event("nevermind:cart-updated"));
      const safeNext = nextPath.startsWith("/") ? nextPath : "/";
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan koneksi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto border border-brand-border bg-white p-7 sm:p-10">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-brand-muted mb-2">
        {mode === "login" ? "Autentikasi Better Auth" : "Daftar Akun Baru"}
      </p>
      <h1 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-2">
        {mode === "login" ? "Masuk" : "Registrasi"}
      </h1>
      <p className="text-xs text-brand-muted mb-7 leading-relaxed">
        {mode === "login"
          ? "Masuk untuk mengakses keranjang, checkout, dan riwayat pesanan Anda."
          : "Buat akun pelanggan NEVERMIND yang tersimpan aman di Neon PostgreSQL."}
      </p>

      {error && (
        <div role="alert" className="mb-6 flex items-start gap-2.5 border border-red-700 bg-red-50 p-3.5 text-xs text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {mode === "register" && (
          <div>
            <label htmlFor="auth-name" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">
              Nama Lengkap
            </label>
            <input
              id="auth-name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nadia Pratama"
              className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@nevermind.id"
            className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-[10px] font-extrabold uppercase tracking-widest mb-1.5">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-brand-dark focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors disabled:opacity-60"
        >
          {loading ? "Memproses..." : mode === "login" ? "Masuk ke Akun" : "Buat Akun"}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {mode === "login" && (
        <div className="mt-7 border-t border-brand-border pt-5 text-[11px] text-brand-muted space-y-2">
          <p className="font-bold uppercase tracking-widest text-[10px] text-brand-dark">Akun Uji (Hasil Seed)</p>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => { setEmail("user@nevermind.id"); setPassword("user123"); }}
              className="text-left border border-brand-border px-3 py-2 hover:border-brand-dark transition-colors"
            >
              User: <span className="font-mono font-semibold text-brand-dark">user@nevermind.id</span> / <span className="font-mono">user123</span>
            </button>
            <button
              type="button"
              onClick={() => { setEmail("admin@nevermind.id"); setPassword("admin123"); }}
              className="text-left border border-brand-border px-3 py-2 hover:border-brand-dark transition-colors"
            >
              Admin: <span className="font-mono font-semibold text-brand-dark">admin@nevermind.id</span> / <span className="font-mono">admin123</span>
            </button>
          </div>
        </div>
      )}

      <p className="mt-7 text-center text-xs text-brand-muted">
        {mode === "login" ? (
          <>
            Belum punya akun?{" "}
            <Link href="/register" className="font-bold text-brand-dark underline">
              Daftar di sini
            </Link>
          </>
        ) : (
          <>
            Sudah punya akun?{" "}
            <Link href="/login" className="font-bold text-brand-dark underline">
              Masuk di sini
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
