"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";

interface AuthFormProps {
  mode: "login" | "register";
}

function friendlyAuthError(code?: string, message?: string): string {
  const normalized = `${code ?? ""} ${message ?? ""}`.toLowerCase();
  if (normalized.includes("already") || normalized.includes("exists")) {
    return "Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.";
  }
  if (normalized.includes("invalid") || normalized.includes("credentials")) {
    return "Email atau password tidak sesuai.";
  }
  if (normalized.includes("password")) {
    return "Password minimal 6 karakter.";
  }
  return message || "Autentikasi gagal. Silakan coba lagi.";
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
      if (mode === "register" && name.trim().length < 2) {
        setError("Nama harus terdiri dari minimal 2 karakter.");
        return;
      }
      if (password.length < 6) {
        setError("Password minimal 6 karakter.");
        return;
      }

      if (mode === "register") {
        const res = await signUp.email({ name: name.trim(), email: email.trim(), password });
        if (res.error) {
          setError(friendlyAuthError(res.error.code, res.error.message));
          return;
        }
      } else {
        const res = await signIn.email({ email: email.trim(), password });
        if (res.error) {
          setError(friendlyAuthError(res.error.code, res.error.message));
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
      <nav aria-label="Navigasi autentikasi" className="grid grid-cols-2 border-b border-brand-border mb-7">
        <Link
          href="/login"
          aria-current={mode === "login" ? "page" : undefined}
          className={`py-3 text-center text-[10px] font-extrabold uppercase tracking-widest whitespace-nowrap transition-colors duration-200 ${
            mode === "login"
              ? "border-b-2 border-brand-dark text-brand-dark"
              : "text-brand-muted hover:text-brand-dark"
          }`}
        >
          Masuk
        </Link>
        <Link
          href="/register"
          aria-current={mode === "register" ? "page" : undefined}
          className={`py-3 text-center text-[10px] font-extrabold uppercase tracking-widest whitespace-nowrap transition-colors duration-200 ${
            mode === "register"
              ? "border-b-2 border-brand-dark text-brand-dark"
              : "text-brand-muted hover:text-brand-dark"
          }`}
        >
          Daftar Akun
        </Link>
      </nav>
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
          className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 active:scale-[0.98] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Memproses..." : mode === "login" ? "Masuk ke Akun" : "Buat Akun"}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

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
