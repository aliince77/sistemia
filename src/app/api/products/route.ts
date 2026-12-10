import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createProduct,
  getAllProducts,
  getPublicProducts,
  isValidCategory,
} from "@/lib/products";
import { PricingModel, ProductInput, ProductStatus } from "@/lib/types";

const VALID_PRICING: PricingModel[] = ["Lisans", "Abonelik (SaaS)", "Özel Teklif"];
const VALID_STATUS: ProductStatus[] = ["active", "draft", "archived"];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll =
      searchParams.get("all") === "true" && (await isAdminAuthenticated());
    const category = searchParams.get("category") ?? undefined;
    const query = searchParams.get("q")?.trim().toLowerCase() ?? "";

    let products = includeAll
      ? await getAllProducts()
      : await getPublicProducts(category);

    if (includeAll && category && category !== "Tümü") {
      products = products.filter((p) => p.category === category);
    }

    if (query) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    return NextResponse.json({ products, total: products.length });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Ürünler yüklenirken bir hata oluştu." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Bu işlem için yönetici girişi gereklidir." },
        { status: 401 }
      );
    }

    const body = (await request.json()) as Partial<ProductInput>;

    if (!body.name?.trim() || !body.tagline?.trim() || !body.description?.trim()) {
      return NextResponse.json(
        { error: "Ürün adı, kısa özet ve açıklama alanları zorunludur." },
        { status: 400 }
      );
    }

    if (!body.category || !isValidCategory(body.category)) {
      return NextResponse.json(
        { error: "Geçersiz ürün kategorisi." },
        { status: 400 }
      );
    }

    const pricingModel: PricingModel =
      body.pricingModel && VALID_PRICING.includes(body.pricingModel)
        ? body.pricingModel
        : "Abonelik (SaaS)";

    const status: ProductStatus =
      body.status && VALID_STATUS.includes(body.status) ? body.status : "active";

    const product = await createProduct({
      name: body.name,
      slug: body.slug,
      tagline: body.tagline,
      description: body.description,
      category: body.category,
      status,
      featured: Boolean(body.featured),
      pricingModel,
      priceLabel: body.priceLabel?.trim() || "Kurumsal Teklif",
      badge: body.badge,
      features: Array.isArray(body.features) ? body.features : [],
      specs: Array.isArray(body.specs) ? body.specs : [],
      integrations: Array.isArray(body.integrations) ? body.integrations : [],
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Ürün oluşturulurken bir hata oluştu." },
      { status: 500 }
    );
  }
}
