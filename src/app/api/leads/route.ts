import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("GET /api/leads error:", err);
    return NextResponse.json(
      { error: "Không thể tải danh sách khách hàng." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const need =
      typeof body?.need === "string" && body.need.trim()
        ? body.need.trim()
        : "Tư vấn tổng thể";
    const source =
      typeof body?.source === "string" && body.source.trim()
        ? body.source.trim()
        : "Trang chủ";
    const budget =
      typeof body?.budget === "string" && body.budget.trim()
        ? body.budget.trim()
        : null;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ Tên và Số điện thoại / Zalo." },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        phone,
        need,
        source,
        budget,
        status: "Mới",
      },
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    console.error("POST /api/leads error:", err);
    return NextResponse.json(
      { error: "Lỗi lưu thông tin khách hàng." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const id = Number(body?.id);
    const status = typeof body?.status === "string" ? body.status.trim() : "";

    if (!id || !status) {
      return NextResponse.json(
        { error: "Thiếu ID hoặc trạng thái." },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ lead });
  } catch (err) {
    console.error("PATCH /api/leads error:", err);
    return NextResponse.json(
      { error: "Không thể cập nhật trạng thái." },
      { status: 500 }
    );
  }
}

