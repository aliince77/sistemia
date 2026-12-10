import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import { ProductManager } from "@/components/ProductManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dinamik Ürün Yönetimi",
  description:
    "Sistemia ürün kataloğunu gerçek zamanlı olarak ekleyin, düzenleyin ve yönetin.",
};

export default async function ManagementPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#16877F]">
          Yönetim Paneli
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
          Dinamik Ürün Yönetimi
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Katalogdaki ürünleri gerçek zamanlı olarak ekleyebilir,
          güncelleyebilir, öne çıkarabilir veya yayından kaldırabilirsiniz.
        </p>
      </div>

      <ProductManager initialProducts={products} />
    </div>
  );
}
