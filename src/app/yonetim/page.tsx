import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllProducts } from "@/lib/products";
import { ProductManager } from "@/components/ProductManager";
import { AdminLogin } from "@/components/AdminLogin";
import { LogoutButton } from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dinamik Ürün Yönetimi",
  description:
    "Sistemia ürün kataloğunu gerçek zamanlı olarak ekleyin, düzenleyin ve yönetin.",
};

export default async function ManagementPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <AdminLogin />
      </div>
    );
  }

  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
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

        <LogoutButton />
      </div>

      <ProductManager initialProducts={products} />
    </div>
  );
}
