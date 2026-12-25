import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Hubungi Kami",
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-brand-surface py-20 sm:py-28 px-6 sm:px-10 md:px-20 border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.4em] text-[#4A4A4F] mb-5">
            Hubungi Kami
          </span>
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.94] uppercase tracking-tight text-brand-dark mb-6">
            Kami Di Sini<br />Untuk Anda
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4F] max-w-md leading-relaxed">
            Ada pertanyaan tentang pesanan, produk, atau kolaborasi? Tim kami siap membantu dengan presisi.
          </p>
        </div>
      </section>

      <section className="border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-border">
          <div className="p-10 sm:p-14 flex flex-col gap-4">
            <Mail className="w-6 h-6" />
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-1">Email Customer Service</h3>
              <p className="text-sm font-bold">care@nevermind.id</p>
            </div>
          </div>
          <div className="p-10 sm:p-14 flex flex-col gap-4">
            <Phone className="w-6 h-6" />
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-1">WhatsApp Hotline</h3>
              <p className="text-sm font-bold">+62 821 5500 8890</p>
            </div>
          </div>
          <div className="p-10 sm:p-14 flex flex-col gap-4">
            <Clock className="w-6 h-6" />
            <div>
              <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted mb-1">Waktu Respon</h3>
              <p className="text-sm font-bold">Kurang dari 24 jam di hari kerja</p>
            </div>
          </div>
        </div>
      </section>

      <ContactClient />
    </main>
  );
}
