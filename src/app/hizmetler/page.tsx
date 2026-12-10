import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CloudCog,
  Code2,
  DatabaseZap,
  ShieldAlert,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Sistemia kurumsal yazılım geliştirme, bulut mimarisi, siber güvenlik ve veri mühendisliği hizmetleri.",
};

const SERVICE_LIST = [
  {
    icon: Code2,
    title: "Özel Kurumsal Yazılım Geliştirme",
    summary:
      "Kurum içi iş akışlarınıza birebir uyum sağlayan, modern web ve mikroservis tabanlı yazılımlar.",
    items: [
      "Next.js, TypeScript, .NET ve Go tabanlı kurumsal uygulamalar",
      "Eski (Legacy) sistemlerin modern mimariye taşınması",
      "API Gateway ve kurumsal entegrasyon katmanı tasarımı",
    ],
  },
  {
    icon: CloudCog,
    title: "Bulut Altyapı & DevOps Yönetimi",
    summary:
      "Kesintisiz çalışan, otomatik ölçeklenen ve maliyet kontrolü sağlayan bulut ortamları.",
    items: [
      "Kubernetes, Docker ve Terraform ile Infrastructure as Code",
      "CI/CD boru hatları ve sıfır kesintili (Zero-Downtime) dağıtım",
      "Hibrit ve çoklu bulut (AWS, GCP, Azure, Yerli Veri Merkezi)",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Siber Güvenlik & KVKK Danışmanlığı",
    summary:
      "Veri varlıklarınızı iç ve dış tehditlere karşı koruyan proaktif güvenlik mimarisi.",
    items: [
      "SIEM/SOAR kurulumu ve 7/24 olay izleme",
      "Sızma testleri ve kod güvenliği denetimleri",
      "KVKK, 5651 ve ISO 27001 teknik uyumluluk",
    ],
  },
  {
    icon: DatabaseZap,
    title: "Veri Mühendisliği & Yapay Zeka",
    summary:
      "Ham veriyi yönetilebilir içgörüye ve otomasyona dönüştüren modern veri platformları.",
    items: [
      "Gerçek zamanlı ETL/ELT veri hatları ve veri ambarları",
      "Kuruma özel izole LLM ve doküman asistanları",
      "Yönetici karar destek ve tahminleme panoları",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
          Hizmetlerimiz
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
          Uçtan Uca Teknoloji ve Mühendislik Hizmetleri
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Hazır ürün portföyümüzün yanı sıra kurumunuza özel yazılım, altyapı ve
          güvenlik projelerinde anahtar teslim çözümler sunuyoruz.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {SERVICE_LIST.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1E33] text-[#34C9B8]">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#0F1E33]">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {service.summary}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#27A99A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0F1E33] p-8 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <h3 className="text-xl font-bold">
            Projeniz için teknik keşif toplantısı planlayalım
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Çözüm mimarlarımız ihtiyaçlarınızı dinleyip en uygun yol haritasını
            hazırlasın.
          </p>
        </div>
        <Link
          href="/iletisim"
          className="inline-flex items-center gap-2 rounded-xl bg-[#27A99A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#34C9B8]"
        >
          İletişime Geç
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
