import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#091322] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/brand/sistemia-mark.svg"
                alt="Sistemia"
                className="h-12 w-12 shrink-0 rounded-xl border border-[#27A99A]/30"
              />
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold tracking-tight text-white">
                  SISTEM<span className="text-[#27A99A]">IA</span>
                </span>
                <span className="mt-1 text-[10.5px] font-semibold tracking-[0.16em] text-slate-400">
                  YAZILIM VE BİLİŞİM TEKNOLOJİLERİ
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Kurumsal ölçekte yazılım mimarisi, bulut altyapı yönetimi, siber
              güvenlik ve yapay zeka destekli iş çözümleri geliştiriyoruz.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27A99A]/30 bg-[#27A99A]/10 px-3 py-1 text-xs font-medium text-[#7EE8DC]">
              <ShieldCheck className="h-3.5 w-3.5" />
              ISO 27001 &amp; KVKK Uyumlu Altyapı
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Kurumsal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/kurumsal" className="hover:text-[#34C9B8] transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/hizmetler" className="hover:text-[#34C9B8] transition-colors">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="/urunler" className="hover:text-[#34C9B8] transition-colors">
                  Ürün Kataloğu
                </Link>
              </li>
              <li>
                <Link href="/yonetim" className="hover:text-[#34C9B8] transition-colors">
                  Ürün Yönetim Paneli
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Çözüm Alanları
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Kurumsal ERP &amp; CRM</li>
              <li>Bulut &amp; Kubernetes Orkestrasyon</li>
              <li>SIEM &amp; Siber Güvenlik</li>
              <li>Veri Analitiği &amp; Yapay Zeka</li>
              <li>Endüstriyel IoT &amp; Otomasyon</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#27A99A] mt-0.5" />
                <span>Teknopark İstanbul, Sanayi Mah. Pendik / İstanbul</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#27A99A]" />
                <span>+90 (216) 555 01 90</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#27A99A]" />
                <span>iletisim@sistemia.com.tr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Sistemia Yazılım ve Bilişim
            Teknolojileri. Tüm hakları saklıdır.
          </p>
          <p>sistemia.com.tr</p>
        </div>
      </div>
    </footer>
  );
}
