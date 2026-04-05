import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moonlight Pilates Studio | Cihangir, İstanbul",
  description:
    "Cihangir'in kalbinde, uzman eğitmenlerle pilates ve yoga dersleri. Bedeninizi ve zihninizi dönüştürün.",
  keywords: ["pilates", "yoga", "cihangir", "istanbul", "studio", "sağlık", "wellness"],
  openGraph: {
    title: "Moonlight Pilates Studio | Cihangir, İstanbul",
    description:
      "Cihangir'in kalbinde, uzman eğitmenlerle pilates ve yoga dersleri.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        {children}
              <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=783c7d11-2836-4558-8a54-825d709a3c97" defer></script>
      </body>
    </html>
  );
}
