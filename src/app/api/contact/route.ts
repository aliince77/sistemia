import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const INQUIRIES_FILE = path.join(process.cwd(), "data", "inquiries.json");

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  productSlug?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Ad soyad, e-posta ve mesaj alanları zorunludur." },
        { status: 400 }
      );
    }

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(INQUIRIES_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    const inquiry = {
      id: `inq-${crypto.randomUUID().slice(0, 8)}`,
      name: body.name.trim(),
      email: body.email.trim(),
      company: body.company?.trim() || "",
      phone: body.phone?.trim() || "",
      productSlug: body.productSlug?.trim() || "",
      message: body.message.trim(),
      createdAt: new Date().toISOString(),
    };

    existing.unshift(inquiry);
    await fs.mkdir(path.dirname(INQUIRIES_FILE), { recursive: true });
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json(
      { success: true, message: "Talebiniz başarıyla alındı." },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Talep gönderilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
