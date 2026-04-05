"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background geometric art */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2D2D2D] to-[#1a1a1a]" />

        {/* Gradient mesh layers */}
        <div
          className="absolute inset-0 animate-gradient opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(196,149,106,0.3), transparent), radial-gradient(ellipse 60% 70% at 80% 60%, rgba(196,149,106,0.15), transparent), radial-gradient(ellipse 50% 50% at 50% 50%, rgba(196,149,106,0.08), transparent)",
          }}
        />

        {/* Floating geometric shapes */}
        <div className="animate-float absolute top-[15%] right-[12%] w-72 h-72 rounded-full border border-[var(--color-accent)]/20 opacity-40" />
        <div className="animate-float-slow absolute bottom-[20%] left-[8%] w-96 h-96 rounded-full border border-white/5 opacity-60" />
        <div
          className="animate-float absolute top-[40%] left-[20%] w-40 h-40 opacity-15"
          style={{
            background: "linear-gradient(135deg, var(--color-accent), transparent)",
            borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
          }}
        />
        <div
          className="animate-float-slow absolute bottom-[30%] right-[20%] w-56 h-56 opacity-10"
          style={{
            background: "linear-gradient(225deg, var(--color-accent), transparent)",
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          }}
        />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent origin-top-right -rotate-[25deg] translate-x-[-30vw]" />
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-white/5 to-transparent origin-top-right -rotate-[25deg] translate-x-[-50vw]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Small label */}
        <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-6">
          Cihangir, İstanbul
        </p>

        {/* Main heading */}
        <h1 className="font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white leading-[1.05] tracking-[-0.03em] mb-8">
          Moonlight
          <br />
          <span className="text-[var(--color-accent)]">Pilates Studio</span>
        </h1>

        {/* Tagline */}
        <p className="text-white/60 text-lg md:text-xl font-[family-name:var(--font-inter)] font-normal max-w-xl mx-auto leading-relaxed mb-12">
          Bedeninizi ve zihninizi bir araya getiren, Cihangir&apos;in en huzurlu pilates deneyimi.
        </p>

        {/* CTA */}
        <a
          href="#hizmetler"
          className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
        >
          Keşfedin
        </a>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/30 text-[0.7rem] uppercase tracking-[0.2em]">
            Aşağı Kaydırın
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
