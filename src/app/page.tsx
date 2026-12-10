import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Cpu,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getFeaturedProducts, getPublicProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

const SERVICES = [
  {
    icon: Server,
    title: "Kurumsal Yazılım Mimarisi",
    description:
      "Yüksek erişilebilirlikli mikroservisler, ERP/CRM entegrasyonları ve kurumunuza özel ölçeklenebilir iş uygulamaları.",
  },
  {
    icon: Cloud,
    title: "Bulut & DevOps Dönüşümü",
    description:
      "Kubernetes orkestrasyonu, hibrit bulut geçişleri, CI/CD otomasyonu ve FinOps maliyet optimizasyonu.",
  },
  {
    icon: Lock,
    title: "Siber Güvenlik & Uyumluluk",
    description:
      "7/24 SOC izleme, SIEM korelasyonu, Zero-Trust ağ mimarisi, KVKK ve ISO 27001 uyumluluk çözümleri.",
  },
  {
    icon: Cpu,
    title: "Veri, Yapay Zeka & IoT",
    description:
      "Gerçek zamanlı veri ambarları, kurumsal LLM asistanları ve endüstriyel saha sensörlerinden kestirimci bakım.",
  },
];

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  const displayProducts =
    featured.length > 0 ? featured.slice(0, 3) : (await getPublicProducts()).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#091322] via-[#0F1E33] to-[#1A2F4F] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(39,169,154,0.18),transparent_50%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27A99A]/30 bg-[#27A99A]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#7EE8DC]">
              <Sparkles className="h-3.5 w-3.5 text-[#F1D9A0]" />
              YAZILIM VE BİLİŞİM TEKNOLOJİLERİ
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
              Kurumsal Dijital Dönüşümde{" "}
              <span className="bg-gradient-to-r from-[#34C9B8] to-[#7EE8DC] bg-clip-text text-transparent">
                Güvenilir Teknoloji
              </span>{" "}
              Ortağınız
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Sistemia; kurumsal ERP sistemlerinden çoklu bulut orkestrasyonuna,
              yapay zeka destekli veri platformlarından siber güvenlik
              çözümlerine kadar işinizi geleceğe taşıyan uçtan uca teknolojiler
              üretir.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/urunler"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27A99A] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#27A99A]/25 transition-all hover:bg-[#34C9B8]"
              >
                Ürünleri Keşfet
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                Demo &amp; Teklif Al
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-3xl border border-white/10 bg-[#0D1A2E]/80 p-8 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-5">
                <img
                  src="/brand/sistemia-mark.svg"
                  alt="Sistemia Amblem"
                  className="h-24 w-24 shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A66A]">
                    Enterprise Ready
                  </p>
                  <p className="mt-1 text-xl font-bold text-white">
                    Sistemia Platform
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Modüler, güvenli ve yüksek performanslı kurumsal altyapı.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div className="rounded-xl bg-white/5 p-3.5">
                  <p className="text-2xl font-extrabold text-[#34C9B8]">%99.95</p>
                  <p className="text-xs text-slate-400">Kurumsal SLA Garantisi</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3.5">
                  <p className="text-2xl font-extrabold text-[#F1D9A0]">120+</p>
                  <p className="text-xs text-slate-400">Aktif Kurumsal Proje</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
              Ürün Portföyümüz
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
              Öne Çıkan Kurumsal Çözümler
            </h2>
          </div>
          <Link
            href="/urunler"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16877F] hover:text-[#0F1E33]"
          >
            Tüm Ürünleri Görüntüle
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
              Uzmanlık Alanlarımız
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
              Mühendislik Odaklı Bilişim Hizmetleri
            </h2>
            <p className="mt-3 text-slate-600">
              İhtiyaç analizinden canlıya alıma, 7/24 izlemeden sürekli
              optimizasyona kadar tüm yaşam döngüsünde yanınızdayız.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6 transition-colors hover:border-[#27A99A]/40"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F1E33] text-[#34C9B8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F1E33]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {srv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-gradient-to-r from-[#0F1E33] to-[#1A2F4F] p-8 text-white shadow-xl sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7EE8DC]">
              <ShieldCheck className="h-4 w-4" />
              Dinamik Ürün &amp; Çözüm Yönetimi
            </div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Kurumunuza özel mimari ve fiyatlandırma için hemen görüşelim.
            </h2>
            <p className="text-sm text-slate-300 sm:text-base">
              Ürün kataloğumuzu dinamik yönetim paneli üzerinden anlık olarak
              güncelleyebilir veya çözüm mimarlarımızdan ücretsiz keşif
              talep edebilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/iletisim"
              className="rounded-xl bg-[#27A99A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#34C9B8]"
            >
              İletişime Geç
            </Link>
            <Link
              href="/yonetim"
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Yönetim Paneli
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
