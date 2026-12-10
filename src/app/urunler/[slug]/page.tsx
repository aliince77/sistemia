import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Puzzle,
  Send,
} from "lucide-react";
import { getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/urunler"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F1E33]"
      >
        <ArrowLeft className="h-4 w-4" />
        Tüm Ürünlere Dön
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1E33]/5 px-3 py-1 text-xs font-semibold text-[#0F1E33]">
                <Layers className="h-3.5 w-3.5 text-[#16877F]" />
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-[#27A99A]/15 px-3 py-1 text-xs font-semibold text-[#116B64]">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-[#16877F]">
              {product.tagline}
            </p>
            <p className="mt-5 leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          {product.features.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#0F1E33]">
                Öne Çıkan Özellikler
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {product.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F7F9FC] p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#27A99A]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.integrations.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-2">
                <Puzzle className="h-5 w-5 text-[#16877F]" />
                <h2 className="text-xl font-bold text-[#0F1E33]">
                  Hazır Entegrasyonlar
                </h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.integrations.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-[#0F1E33] p-7 text-white shadow-lg">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7EE8DC]">
              {product.pricingModel}
            </span>
            <p className="mt-2 text-3xl font-extrabold">{product.priceLabel}</p>
            <p className="mt-2 text-sm text-slate-300">
              Kurumunuzun kullanıcı sayısı ve modül ihtiyaçlarına göre esnek
              lisanslama seçenekleri.
            </p>

            <Link
              href={`/iletisim?urun=${encodeURIComponent(product.name)}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#27A99A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#34C9B8]"
            >
              <Send className="h-4 w-4" />
              Demo &amp; Teklif Talep Et
            </Link>

            {product.externalUrl && (
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <ExternalLink className="h-4 w-4" />
                Canlı Platforma Git
              </a>
            )}
          </div>

          {product.specs.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#16877F]" />
                <h3 className="text-base font-bold text-[#0F1E33]">
                  Teknik Özellikler
                </h3>
              </div>
              <dl className="mt-4 divide-y divide-slate-100">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="font-semibold text-[#0F1E33] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
