"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Mat Pilates",
    description:
      "Kendi vücut ağırlığınızla gerçekleştirilen mat pilates dersleri, derin kaslarınızı güçlendirir ve esnekliğinizi artırır. Her seviyeye uygun programlarımızla bedeninizi yeniden keşfedin.",
    accentColor: "bg-rose-50 border-rose-200",
    iconBg: "bg-rose-100 text-rose-600 group-hover:bg-rose-600",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h1.5m15 0H21m-9-9v1.5m0 15V21m-6.364-2.636l1.06-1.06m8.488-8.488l1.06-1.06M5.636 5.636l1.06 1.06m8.488 8.488l1.06 1.06" />
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    title: "Reformer Pilates",
    description:
      "Profesyonel reformer ekipmanlarıyla, dirençli ve kontrollü hareketler sayesinde kas tonusu oluşturun. Birebir veya küçük grup derslerimizle kişiye özel çalışma imkanı.",
    accentColor: "bg-violet-50 border-violet-200",
    iconBg: "bg-violet-100 text-violet-600 group-hover:bg-violet-600",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="10" width="20" height="4" rx="1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 10V7a1 1 0 011-1h2a1 1 0 011 1v3M14 10V7a1 1 0 011-1h2a1 1 0 011 1v3M8 14v3M16 14v3" />
      </svg>
    ),
  },
  {
    title: "Yoga & Meditasyon",
    description:
      "Geleneksel yoga pratikleri ve rehberli meditasyon seanslarıyla iç huzurunuzu bulun. Nefes teknikleri ve mindfulness çalışmalarıyla günlük stresinizi azaltın.",
    accentColor: "bg-amber-50 border-amber-200",
    iconBg: "bg-amber-100 text-amber-600 group-hover:bg-amber-600",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 2-3 3.5-3 5.5a3 3 0 006 0C15 6.5 13.2 5 12 3z" />
        <circle cx="12" cy="14" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v3M8 21h8M7 14c-1.5-.5-3-1.5-3-3.5S5.5 7 7 6M17 14c1.5-.5 3-1.5 3-3.5S18.5 7 17 6" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section id="hizmetler" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-20 reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Hizmetler
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-[var(--color-text)] leading-tight tracking-[-0.02em]">
            Sizin İçin Sunduklarımız
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group ${service.accentColor} border rounded-2xl p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/40`}
            >
              <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 group-hover:text-white transition-all duration-300 shadow-sm`}>
                {service.icon}
              </div>
              <h3 className="font-semibold text-lg text-[var(--color-text)] mb-3">
                {service.title}
              </h3>
              <p className="text-[var(--color-text-muted)] leading-[1.8] text-[1rem]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-[var(--color-text-muted)] mb-6">
            Hangi programın size uygun olduğunu birlikte keşfedelim.
          </p>
          <a
            href="#iletisim"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.02] hover:shadow-lg transition-all duration-200"
          >
            Ücretsiz Danışmanlık
          </a>
        </div>
      </div>
    </section>
  );
}
