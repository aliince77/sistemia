"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PricingModel,
  Product,
  ProductCategory,
  ProductSpec,
  ProductStatus,
} from "@/lib/types";

interface FormState {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  featured: boolean;
  pricingModel: PricingModel;
  priceLabel: string;
  badge: string;
  featuresText: string;
  integrationsText: string;
  specs: ProductSpec[];
}

const EMPTY_FORM: FormState = {
  name: "",
  slug: "",
  tagline: "",
  description: "",
  category: "Kurumsal Yazılım",
  status: "active",
  featured: false,
  pricingModel: "Abonelik (SaaS)",
  priceLabel: "Kurumsal Teklif",
  badge: "",
  featuresText: "",
  integrationsText: "",
  specs: [{ label: "", value: "" }],
};

const STATUS_BADGE: Record<ProductStatus, { label: string; cls: string }> = {
  active: {
    label: "Yayında",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  draft: {
    label: "Taslak",
    cls: "bg-amber-50 text-amber-700 border-amber-200",
  },
  archived: {
    label: "Arşiv",
    cls: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export function ProductManager({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Tümü");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const stats = useMemo(() => {
    const active = products.filter((p) => p.status === "active").length;
    const featured = products.filter((p) => p.featured).length;
    const draft = products.filter((p) => p.status !== "active").length;
    return { total: products.length, active, featured, draft };
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = categoryFilter === "Tümü" || p.category === categoryFilter;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, search, categoryFilter]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      tagline: product.tagline,
      description: product.description,
      category: product.category,
      status: product.status,
      featured: product.featured,
      pricingModel: product.pricingModel,
      priceLabel: product.priceLabel,
      badge: product.badge ?? "",
      featuresText: product.features.join("\n"),
      integrationsText: product.integrations.join(", "),
      specs:
        product.specs.length > 0
          ? product.specs
          : [{ label: "", value: "" }],
    });
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      name: form.name,
      slug: form.slug || undefined,
      tagline: form.tagline,
      description: form.description,
      category: form.category,
      status: form.status,
      featured: form.featured,
      pricingModel: form.pricingModel,
      priceLabel: form.priceLabel,
      badge: form.badge,
      features: form.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      integrations: form.integrationsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      specs: form.specs.filter((s) => s.label.trim() && s.value.trim()),
    };

    try {
      const url = editingId
        ? `/api/products/${editingId}`
        : "/api/products";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "İşlem başarısız." });
        return;
      }

      if (editingId) {
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? data.product : p))
        );
        setFeedback({
          type: "success",
          text: `"${data.product.name}" güncellendi.`,
        });
      } else {
        setProducts((prev) => [data.product, ...prev]);
        setFeedback({
          type: "success",
          text: `"${data.product.name}" kataloğa eklendi.`,
        });
      }
      setModalOpen(false);
    } catch {
      setFeedback({ type: "error", text: "Sunucu bağlantı hatası." });
    } finally {
      setSaving(false);
    }
  }

  async function toggleFeatured(product: Product) {
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !product.featured }),
      });
      if (res.ok) {
        const data = await res.json();
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? data.product : p))
        );
      }
    } catch {
      setFeedback({ type: "error", text: "Öne çıkarma durumu güncellenemedi." });
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setConfirmDeleteId(null);
        setFeedback({ type: "success", text: "Ürün silindi." });
      } else {
        setFeedback({ type: "error", text: "Ürün silinemedi." });
      }
    } catch {
      setFeedback({ type: "error", text: "Sunucu bağlantı hatası." });
    }
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Toplam Ürün
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#0F1E33]">
            {stats.total}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Yayında
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">
            {stats.active}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Öne Çıkan
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#16877F]">
            {stats.featured}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Taslak / Arşiv
          </p>
          <p className="mt-2 text-3xl font-extrabold text-amber-600">
            {stats.draft}
          </p>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-semibold underline"
          >
            Kapat
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ürün adı veya slug ara..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-[#27A99A] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0F1E33] focus:border-[#27A99A] focus:outline-none"
          >
            <option value="Tümü">Tüm Kategoriler</option>
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1E33] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16877F]"
        >
          <Plus className="h-4 w-4" />
          Yeni Ürün Ekle
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Ürün</th>
                <th className="px-5 py-3.5">Kategori</th>
                <th className="px-5 py-3.5">Fiyatlandırma</th>
                <th className="px-5 py-3.5">Durum</th>
                <th className="px-5 py-3.5 text-center">Öne Çıkan</th>
                <th className="px-5 py-3.5 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    Kayıtlı ürün bulunamadı.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => {
                  const badge = STATUS_BADGE[product.status];
                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#0F1E33]">
                          {product.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          /{product.slug}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {product.category}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-[#0F1E33]">
                          {product.priceLabel}
                        </div>
                        <div className="text-xs text-slate-400">
                          {product.pricingModel}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleFeatured(product)}
                          title="Öne çıkar / kaldır"
                          className={`inline-flex rounded-lg p-1.5 transition-colors ${
                            product.featured
                              ? "text-[#C5A66A] bg-[#C5A66A]/10"
                              : "text-slate-300 hover:text-slate-500"
                          }`}
                        >
                          <Star
                            className="h-4 w-4"
                            fill={product.featured ? "currentColor" : "none"}
                          />
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/urunler/${product.slug}`}
                            title="Sayfayı Görüntüle"
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0F1E33]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEdit(product)}
                            title="Düzenle"
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#16877F]"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>

                          {confirmDeleteId === product.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleDelete(product.id)}
                                className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700"
                              >
                                Onayla
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600"
                              >
                                İptal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(product.id)}
                              title="Sil"
                              className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-[#0F1E33]">
                {editingId ? "Ürünü Düzenle" : "Yeni Ürün Oluştur"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Ürün Adı *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    URL Slug (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="Otomatik oluşturulur"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Kısa Özet (Tagline) *
                </label>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Detaylı Açıklama *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as ProductCategory,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Durum
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as ProductStatus,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  >
                    <option value="active">Yayında</option>
                    <option value="draft">Taslak</option>
                    <option value="archived">Arşiv</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Rozet (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Örn: Yeni, Popüler"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Fiyatlandırma Modeli
                  </label>
                  <select
                    value={form.pricingModel}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        pricingModel: e.target.value as PricingModel,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  >
                    <option value="Abonelik (SaaS)">Abonelik (SaaS)</option>
                    <option value="Lisans">Lisans</option>
                    <option value="Özel Teklif">Özel Teklif</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Fiyat Etiketi
                  </label>
                  <input
                    type="text"
                    value={form.priceLabel}
                    onChange={(e) =>
                      setForm({ ...form, priceLabel: e.target.value })
                    }
                    placeholder="Örn: ₺14.900 / ay"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Özellikler (Her satıra bir özellik)
                </label>
                <textarea
                  rows={3}
                  value={form.featuresText}
                  onChange={(e) =>
                    setForm({ ...form, featuresText: e.target.value })
                  }
                  placeholder="Çoklu şirket desteği&#10;REST & GraphQL API"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Entegrasyonlar (Virgülle ayırın)
                </label>
                <input
                  type="text"
                  value={form.integrationsText}
                  onChange={(e) =>
                    setForm({ ...form, integrationsText: e.target.value })
                  }
                  placeholder="Microsoft 365, SAP, PostgreSQL"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#27A99A] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Teknik Özellikler
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        specs: [...form.specs, { label: "", value: "" }],
                      })
                    }
                    className="text-xs font-semibold text-[#16877F] hover:underline"
                  >
                    + Satır Ekle
                  </button>
                </div>
                <div className="space-y-2">
                  {form.specs.map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Başlık (Örn: SLA)"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        className="w-1/2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-[#27A99A] focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Değer (Örn: %99.95)"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        className="w-1/2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-[#27A99A] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#0F1E33]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#16877F] focus:ring-[#27A99A]"
                />
                Ana sayfada öne çıkan ürün olarak göster
              </label>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#0F1E33] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16877F] disabled:opacity-60"
                >
                  {saving
                    ? "Kaydediliyor..."
                    : editingId
                    ? "Değişiklikleri Kaydet"
                    : "Ürünü Oluştur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
