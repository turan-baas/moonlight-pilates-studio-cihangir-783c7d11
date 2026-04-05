"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur-[12px]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#anasayfa"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight z-50"
        >
          <span className={`transition-colors duration-500 ${scrolled ? "text-[var(--color-primary)]" : "text-white"}`}>
            Moonlight
          </span>
          <span className="text-[var(--color-accent)] ml-1">Pilates</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="ml-2 bg-[var(--color-accent)] text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.02] hover:shadow-lg transition-all duration-200"
          >
            İletişim
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menü"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled ? "bg-[var(--color-primary)]" : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "opacity-0"
                : scrolled ? "bg-[var(--color-primary)]" : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled ? "bg-[var(--color-primary)]" : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)]/95 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {mobileOpen && (
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`stagger-${i + 1} text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold tracking-wide`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              onClick={() => setMobileOpen(false)}
              className="stagger-6 mt-4 bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-3.5 rounded-full hover:bg-[var(--color-accent-dark)] transition-all duration-200"
            >
              İletişim
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
