import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Leruo Lux Scents | Bespoke Alchemy & UAE Parfum Boutique",
  description:
    "Craft your unique custom signature fragrance or explore our curated luxury collection of imported UAE and classic Eau de Parfum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#050505] text-[#F3F3F0] antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
