import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sistemia | Yazılım ve Bilişim Teknolojileri",
    template: "%s | Sistemia",
  },
  description:
    "Sistemia Yazılım ve Bilişim Teknolojileri — Kurumsal ERP, bulut orkestrasyon, siber güvenlik, veri analitiği ve endüstriyel IoT çözümleri.",
  icons: {
    icon: "/brand/sistemia-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-[#F7F9FC] text-[#0F1E33]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
