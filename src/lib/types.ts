export const PRODUCT_CATEGORIES = [
  "Kurumsal Yazılım",
  "Bulut & Altyapı",
  "Siber Güvenlik",
  "Veri & Yapay Zeka",
  "IoT & Otomasyon",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type ProductStatus = "active" | "draft" | "archived";

export type PricingModel = "Lisans" | "Abonelik (SaaS)" | "Özel Teklif";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  featured: boolean;
  pricingModel: PricingModel;
  priceLabel: string;
  badge?: string;
  externalUrl?: string;
  features: string[];
  specs: ProductSpec[];
  integrations: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  slug?: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status?: ProductStatus;
  featured?: boolean;
  pricingModel: PricingModel;
  priceLabel: string;
  badge?: string;
  externalUrl?: string;
  features: string[];
  specs?: ProductSpec[];
  integrations?: string[];
}
