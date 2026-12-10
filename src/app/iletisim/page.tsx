import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Sistemia kurumsal satış, demo talebi ve teknik danışmanlık iletişim bilgileri.",
};

type PageProps = {
  searchParams: Promise<{ urun?: string }>;
};

export default async function ContactPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const defaultProduct = params.urun ?? "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
          İletişim
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
          Bizimle İletişime Geçin
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Ürünlerimiz hakkında canlı demo talep etmek veya kurumunuza özel
          teknoloji projeleri için teklif almak üzere formu doldurabilirsiniz.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm defaultProduct={defaultProduct} />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-[#0F1E33]">
              Merkez Ofis &amp; İletişim
            </h2>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#16877F]" />
                <div>
                  <p className="font-semibold text-[#0F1E33]">Adres</p>
                  <p>Teknopark İstanbul, Sanayi Mah. Pendik / İstanbul</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#16877F]" />
                <div>
                  <p className="font-semibold text-[#0F1E33]">Telefon</p>
                  <p>+90 (216) 555 01 90</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#16877F]" />
                <div>
                  <p className="font-semibold text-[#0F1E33]">E-Posta</p>
                  <p>iletisim@sistemia.com.tr</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#16877F]" />
                <div>
                  <p className="font-semibold text-[#0F1E33]">Çalışma Saatleri</p>
                  <p>Pazartesi - Cuma: 09:00 - 18:00 (7/24 SLA Destek)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
