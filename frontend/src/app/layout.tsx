import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mandirpedia — Hindu Panchang, Chogadhiya, Rashifal & Chalisa",
  description:
    "Live Hindu Panchang, Chogadhiya, Rahukaal, Rashifal, Chalisa, Aarti and complete Vedic almanac. Daily panchang in Hindi and English.",
  keywords: "panchang, chogadhiya, rashifal, rahukaal, chalisa, aarti, mandirpedia, hindu calendar",
};

import { LanguageProvider } from "@/components/LanguageContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={inter.variable}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;900&family=Cinzel+Decorative:wght@700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0a0704] text-white antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
