import type { Metadata } from "next";
import { Box, Cpu, Maximize, RefreshCw, ShieldCheck, Triangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami",
};

export default function AboutPage() {
  return (
    <main>
      <section className="bg-brand-surface py-20 sm:py-28 px-6 sm:px-10 md:px-20 border-b border-brand-border text-center">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.4em] text-[#4A4A4F] mb-6">
            Kultur &amp; Identitas
          </span>
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-[92px] leading-[0.92] uppercase tracking-tighter text-brand-dark mb-8">
            Tentang Kami
          </h1>
          <p className="text-sm sm:text-lg font-medium text-[#4A4A4F] max-w-2xl mx-auto leading-relaxed">
            Nevermind lahir dari kebutuhan akan pakaian yang tidak hanya estetis, namun mampu beradaptasi dengan ritme hidup urban yang dinamis.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-10 md:px-20 border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-muted mb-3 block">
              Narasi Brand
            </span>
            <h2 className="font-display font-extrabold text-4xl uppercase tracking-tight">Dibalik Presisi</h2>
          </div>
          <div className="space-y-6 text-sm sm:text-base text-brand-muted leading-loose">
            <p>
              Berawal di tahun 2026 dari sebuah studio desain di Surabaya, Nevermind dimulai dengan satu pertanyaan mendasar: Mengapa kita harus memilih antara fungsi dan gaya? Di lingkungan urban yang menuntut mobilitas tinggi, pakaian kita seharusnya menjadi pendukung, bukan penghambat.
            </p>
            <p>
              Kami mengembangkan konsep Monochrome Architectural Streetwear — filosofi desain yang memadukan garis arsitektural tegas dengan material teknis premium. Setiap saku, jahitan, dan tekstur kain dirancang untuk nilai guna maksimal.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-10 md:px-20 border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight text-center mb-14">
            Filosofi Desain
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-border border border-brand-border">
            <div className="p-10 space-y-5">
              <Box className="w-7 h-7" />
              <h3 className="text-xs font-extrabold uppercase tracking-widest">Fungsionalitas Pertama</h3>
              <p className="text-xs text-brand-muted leading-loose">Setiap elemen memiliki tujuan penggunaan yang jelas untuk mobilitas urban harian.</p>
            </div>
            <div className="p-10 space-y-5">
              <Triangle className="w-7 h-7" />
              <h3 className="text-xs font-extrabold uppercase tracking-widest">Estetika Minimalis</h3>
              <p className="text-xs text-brand-muted leading-loose">Menghilangkan ornamen berlebihan untuk menonjolkan proporsi dan siluet yang jujur.</p>
            </div>
            <div className="p-10 space-y-5">
              <ShieldCheck className="w-7 h-7" />
              <h3 className="text-xs font-extrabold uppercase tracking-widest">Kualitas Premium</h3>
              <p className="text-xs text-brand-muted leading-loose">Material workwear canvas, full-grain leather, dan raw selvedge denim pilihan.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-10 md:px-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-8 border border-brand-border">
            <Maximize className="w-6 h-6 mb-5" />
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest mb-3">Skala Arsitektural</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Dirancang dengan mempertimbangkan proporsi tubuh dan ruang gerak.</p>
          </div>
          <div className="p-8 border border-brand-border">
            <RefreshCw className="w-6 h-6 mb-5" />
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest mb-3">Siklus Hidup Panjang</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Awet secara fisik dan tetap relevan lintas musim.</p>
          </div>
          <div className="p-8 border border-brand-border">
            <Cpu className="w-6 h-6 mb-5" />
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest mb-3">Kejujuran Material</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Menonjolkan karakter alami kain teknis, kanvas, dan denim tanpa rekayasa berlebih.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
