import { Suspense } from "react";
import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Daftar Akun",
};

export default function RegisterPage() {
  return (
    <main className="flex-1 bg-brand-card/40 py-16 sm:py-24 px-5 flex items-center justify-center">
      <Suspense fallback={<div className="text-xs uppercase tracking-widest text-brand-muted">Memuat...</div>}>
        <AuthForm mode="register" />
      </Suspense>
    </main>
  );
}
