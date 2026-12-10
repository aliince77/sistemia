import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27A99A]/50 hover:shadow-lg">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1E33]/5 px-3 py-1 text-xs font-semibold text-[#0F1E33]">
            <Layers className="h-3.5 w-3.5 text-[#16877F]" />
            {product.category}
          </span>
          {product.badge && (
            <span className="rounded-full bg-[#27A99A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#116B64]">
              {product.badge}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F1E33] group-hover:text-[#16877F] transition-colors">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {product.tagline}
        </p>

        {product.features.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
            {product.features.slice(0, 3).map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-600"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#27A99A]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {product.pricingModel}
          </span>
          <span className="text-base font-bold text-[#0F1E33]">
            {product.priceLabel}
          </span>
        </div>
        <Link
          href={`/urunler/${product.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1E33] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#16877F]"
        >
          İncele
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
