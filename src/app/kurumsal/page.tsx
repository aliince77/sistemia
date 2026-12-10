import type { Metadata } from "next";
import { Award, Building2, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Kurumsal",
  description:
    "Sistemia Yazılım ve Bilişim Teknolojileri hakkında, vizyonumuz, misyonumuz ve mühendislik yaklaşımımız.",
};

export default function CorporatePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
            Kurumsal
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
            Teknolojiyi Kurumsal Güce Dönüştürüyoruz
          </h1>
          <p className="text-base leading-relaxed text-slate-600">
            Sistemia Yazılım ve Bilişim Teknolojileri, işletmelerin dijital
            altyapılarını modern, güvenli ve sürdürülebilir temeller üzerine
            kurmak amacıyla kurulmuş bir teknoloji şirketidir.
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            Finans, üretim, lojistik ve enerji başta olmak üzere kritik
            sektörlerde görev alan mühendislik ekibimiz; yüksek erişilebilirlikli
            yazılım sistemleri, bulut otomasyonu ve siber güvenlik çözümleri
            geliştirir.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-center">
            <img
              src="/brand/sistemia-mark.svg"
              alt="Sistemia 3D Amblem"
              className="mx-auto h-36 w-36"
            />
            <p className="mt-5 text-lg font-bold text-[#0F1E33]">
              SISTEMIA
            </p>
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500">
              YAZILIM VE BİLİŞİM TEKNOLOJİLERİ
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Building2,
            title: "Güçlü Altyapı",
            desc: "Yüksek trafikli ve kritik kurumsal iş yükleri için kesintisiz mimari.",
          },
          {
            icon: ShieldCheck,
            title: "Güvenlik Önceliği",
            desc: "Tasarımdan itibaren güvenlik (Security by Design) ve KVKK uyumu.",
          },
          {
            icon: Users,
            title: "Uzman Ekip",
            desc: "Yazılım mimarları, DevOps mühendisleri ve siber güvenlik uzmanları.",
          },
          {
            icon: Award,
            title: "Sürdürülebilir Değer",
            desc: "Uzun ömürlü, modüler ve kurum içi ekiplerce kolay yönetilen sistemler.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F1E33]/5 text-[#16877F]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#0F1E33]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
