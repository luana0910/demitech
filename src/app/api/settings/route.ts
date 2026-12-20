import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();

    const settings = await prisma.siteSettings.upsert({
      where: { id: 1 },
      update: {
        heroBadge: String(body.heroBadge ?? ""),
        heroTitle: String(body.heroTitle ?? ""),
        heroDesc: String(body.heroDesc ?? ""),
        expressPrice: String(body.expressPrice ?? ""),
        hotline: String(body.hotline ?? ""),
        email: String(body.email ?? ""),
        enable3D: Boolean(body.enable3D),
        showBadge: Boolean(body.showBadge),
        showCopilot: Boolean(body.showCopilot),
      },
      create: {
        id: 1,
        heroBadge: String(body.heroBadge ?? ""),
        heroTitle: String(body.heroTitle ?? ""),
        heroDesc: String(body.heroDesc ?? ""),
        expressPrice: String(body.expressPrice ?? ""),
        hotline: String(body.hotline ?? ""),
        email: String(body.email ?? ""),
        enable3D: Boolean(body.enable3D),
        showBadge: Boolean(body.showBadge),
        showCopilot: Boolean(body.showCopilot),
      },
    });

    return NextResponse.json({ settings });
  } catch (err) {
    console.error("PUT /api/settings error:", err);
    return NextResponse.json(
      { error: "Không thể lưu cấu hình website." },
      { status: 500 }
    );
  }
}

