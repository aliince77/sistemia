import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Product, ProductInput, PRODUCT_CATEGORIES, ProductCategory } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "products.json");

const TURKISH_MAP: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

export function slugify(text: string): string {
  const normalized = text
    .split("")
    .map((ch) => TURKISH_MAP[ch] ?? ch)
    .join("")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return normalized || `urun-${Date.now()}`;
}

async function readStore(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Product[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, "[]", "utf8");
      return [];
    }
    throw err;
  }
}

async function writeStore(products: Product[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf8");
}

export async function getAllProducts(): Promise<Product[]> {
  const products = await readStore();
  return products.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function getPublicProducts(category?: string): Promise<Product[]> {
  const products = await getAllProducts();
  return products.filter((p) => {
    if (p.status !== "active") return false;
    if (category && category !== "Tümü" && p.category !== category) return false;
    return true;
  });
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getPublicProducts();
  return products.filter((p) => p.featured);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await readStore();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await readStore();
  return products.find((p) => p.id === id) ?? null;
}

export function isValidCategory(value: string): value is ProductCategory {
  return (PRODUCT_CATEGORIES as readonly string[]).includes(value);
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const products = await readStore();
  const baseSlug = slugify(input.slug?.trim() || input.name);

  let uniqueSlug = baseSlug;
  let counter = 2;
  while (products.some((p) => p.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const now = new Date().toISOString();
  const product: Product = {
    id: `prod-${crypto.randomUUID().slice(0, 8)}`,
    slug: uniqueSlug,
    name: input.name.trim(),
    tagline: input.tagline.trim(),
    description: input.description.trim(),
    category: input.category,
    status: input.status ?? "active",
    featured: Boolean(input.featured),
    pricingModel: input.pricingModel,
    priceLabel: input.priceLabel.trim(),
    badge: input.badge?.trim() || undefined,
    externalUrl: input.externalUrl?.trim() || undefined,
    features: input.features.map((f) => f.trim()).filter(Boolean),
    specs: (input.specs ?? []).filter((s) => s.label.trim() && s.value.trim()),
    integrations: (input.integrations ?? []).map((i) => i.trim()).filter(Boolean),
    createdAt: now,
    updatedAt: now,
  };

  products.unshift(product);
  await writeStore(products);
  return product;
}

export async function updateProduct(
  id: string,
  patch: Partial<ProductInput>
): Promise<Product | null> {
  const products = await readStore();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const current = products[index];
  let nextSlug = current.slug;

  if (patch.slug !== undefined && patch.slug.trim()) {
    const candidate = slugify(patch.slug);
    const conflict = products.some((p) => p.id !== id && p.slug === candidate);
    nextSlug = conflict ? `${candidate}-${id.slice(-4)}` : candidate;
  }

  const updated: Product = {
    ...current,
    name: patch.name !== undefined ? patch.name.trim() : current.name,
    slug: nextSlug,
    tagline: patch.tagline !== undefined ? patch.tagline.trim() : current.tagline,
    description:
      patch.description !== undefined ? patch.description.trim() : current.description,
    category: patch.category !== undefined ? patch.category : current.category,
    status: patch.status !== undefined ? patch.status : current.status,
    featured: patch.featured !== undefined ? Boolean(patch.featured) : current.featured,
    pricingModel:
      patch.pricingModel !== undefined ? patch.pricingModel : current.pricingModel,
    priceLabel:
      patch.priceLabel !== undefined ? patch.priceLabel.trim() : current.priceLabel,
    badge:
      patch.badge !== undefined ? patch.badge.trim() || undefined : current.badge,
    externalUrl:
      patch.externalUrl !== undefined
        ? patch.externalUrl.trim() || undefined
        : current.externalUrl,
    features:
      patch.features !== undefined
        ? patch.features.map((f) => f.trim()).filter(Boolean)
        : current.features,
    specs:
      patch.specs !== undefined
        ? patch.specs.filter((s) => s.label.trim() && s.value.trim())
        : current.specs,
    integrations:
      patch.integrations !== undefined
        ? patch.integrations.map((i) => i.trim()).filter(Boolean)
        : current.integrations,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updated;
  await writeStore(products);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await readStore();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  await writeStore(next);
  return true;
}
