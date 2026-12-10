import type { Metadata } from "next";
import { getPublicProducts } from "@/lib/products";
import { ProductCatalog } from "@/components/ProductCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Sistemia kurumsal yazılım, bulut orkestrasyon, siber güvenlik, veri analitiği ve IoT ürün kataloğu.",
};

export default async function ProductsPage() {
  const products = await getPublicProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
          Ürün Kataloğu
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
          Kurumsal Teknoloji Ürünlerimiz
        </h1>
        <p className="mt-3 text-base text-slate-600">
          İş süreçlerinizi hızlandıran, güvenli ve ölçeklenebilir Sistemia
          yazılım çözümlerini kategoriye göre filtreleyip inceleyebilirsiniz.
        </p>
      </div>

      <div className="mt-10">
        <ProductCatalog initialProducts={products} />
      </div>
    </div>
  );
}
