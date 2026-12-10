"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Settings2 } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/kurumsal", label: "Kurumsal" },
  { href: "/iletisim", label: "İletişim" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-22 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
          <img
            src="/brand/sistemia-mark.svg"
            alt="Sistemia Amblem"
            className="h-12 w-12 shrink-0 rounded-xl shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F1E33]">
              SISTEM<span className="text-[#16877F]">IA</span>
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-[#526273]">
              YAZILIM VE BİLİŞİM TEKNOLOJİLERİ
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#0F1E33]/5 text-[#16877F]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#0F1E33]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/yonetim"
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/yonetim")
                ? "border-[#16877F] bg-[#16877F]/10 text-[#16877F]"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <Settings2 className="h-4 w-4" />
            Ürün Yönetimi
          </Link>
          <Link
            href="/iletisim"
            className="inline-flex items-center justify-center rounded-lg bg-[#0F1E33] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1A2F4F]"
          >
            Teklif Al
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Menüyü aç"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#0F1E33]/5 text-[#16877F]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <hr className="my-2 border-slate-100" />
            <Link
              href="/yonetim"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Settings2 className="h-4 w-4 text-[#16877F]" />
              Ürün Yönetimi
            </Link>
            <Link
              href="/iletisim"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0F1E33] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Teklif Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
