"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 60% */}
          <div className="lg:col-span-3 reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-[var(--color-text)] leading-tight tracking-[-0.02em] mb-8">
              Cihangir&apos;in Kalbinde,
              <br />
              Huzurun Adresi
            </h2>

            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                Moonlight Pilates Studio, İstanbul&apos;un en renkli ve kültürel semtlerinden biri olan
                Cihangir&apos;de, Çubukçu Çıkmazı&apos;nın sakin atmosferinde kuruldu. Burası sadece bir
                stüdyo değil; bedeninizi ve zihninizi yeniden keşfedeceğiniz bir alan.
              </p>
              <p>
                Uzman eğitmenlerimiz, her seviyeye uygun derslerle sizinle birebir ilgilenirken,
                kişiselleştirilmiş programlarla hedeflerinize ulaşmanızı sağlıyor. Pilates&apos;in dönüştürücü
                gücüne olan tutkumuz, her derste hissettiğiniz farkla ortaya çıkıyor.
              </p>
              <p>
                Cihangir&apos;in benzersiz enerjisinden ilham alarak, modern ekipmanlarımız ve sıcak
                ortamımızla, stüdyomuzu ikinci eviniz gibi hissetmenizi istiyoruz. Sizi de bu
                yolculuğa davet ediyoruz.
              </p>
            </div>
          </div>

          {/* Trust signals — 40% */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="grid grid-cols-2 gap-5">
              {/* Years */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-[2.5rem] font-bold text-[var(--color-primary)] leading-none">
                  8+
                </p>
                <p className="text-[var(--color-text-muted)] text-sm mt-2">Yıllık Deneyim</p>
              </div>

              {/* Students */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-[2.5rem] font-bold text-[var(--color-primary)] leading-none">
                  500+
                </p>
                <p className="text-[var(--color-text-muted)] text-sm mt-2">Mutlu Öğrenci</p>
              </div>

              {/* Classes per week */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-[2.5rem] font-bold text-[var(--color-primary)] leading-none">
                  30+
                </p>
                <p className="text-[var(--color-text-muted)] text-sm mt-2">Haftalık Ders</p>
              </div>

              {/* Expert instructors */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                  </svg>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-[2.5rem] font-bold text-[var(--color-primary)] leading-none">
                  6
                </p>
                <p className="text-[var(--color-text-muted)] text-sm mt-2">Uzman Eğitmen</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
