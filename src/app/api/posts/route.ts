import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { evaluateSEO, slugifyVN } from "@/lib/seo";
import { requireAdmin, isAdminAuthenticated } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const onlyPublished = req.nextUrl.searchParams.get("status") === "PUBLISHED";
    if (!onlyPublished) {
      const ok = await isAdminAuthenticated();
      if (!ok) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }
    const posts = await prisma.blogPost.findMany({
      where: onlyPublished ? { status: "PUBLISHED" } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ posts });
  } catch (err) {
    console.error("GET /api/posts error:", err);
    return NextResponse.json(
      { error: "Không thể tải danh sách bài viết." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const keyword = String(body.keyword ?? "").trim() || "dịch vụ demitech";
    const category = String(body.category ?? "Thiết kế Web 24h–48h").trim();
    const postBody = String(body.body ?? "").trim();
    const metaDescription =
      String(body.metaDescription ?? "").trim() || postBody.slice(0, 155);
    const status = body.status === "DRAFT" ? "DRAFT" : "PUBLISHED";

    if (!title || !postBody) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ Tiêu đề và Nội dung bài viết." },
        { status: 400 }
      );
    }

    const baseSlug = slugifyVN(title) || `bai-viet-${Date.now()}`;
    const existing = await prisma.blogPost.findUnique({
      where: { slug: baseSlug },
    });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const { score } = evaluateSEO(keyword, title, metaDescription, postBody);
    const now = new Date();
    const publishedDate = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const post = await prisma.blogPost.create({
      data: {
        slug,
        title,
        keyword,
        category,
        metaDescription,
        body: postBody,
        seoScore: score,
        status,
        publishedDate,
      },
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    console.error("POST /api/posts error:", err);
    return NextResponse.json(
      { error: "Không thể tạo bài viết." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: "Thiếu ID bài viết." }, { status: 400 });
    }

    const title = String(body.title ?? "").trim();
    const keyword = String(body.keyword ?? "").trim() || "dịch vụ demitech";
    const category = String(body.category ?? "Thiết kế Web 24h–48h").trim();
    const postBody = String(body.body ?? "").trim();
    const metaDescription =
      String(body.metaDescription ?? "").trim() || postBody.slice(0, 155);
    const status = body.status === "DRAFT" ? "DRAFT" : "PUBLISHED";

    const { score } = evaluateSEO(keyword, title, metaDescription, postBody);

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        title,
        keyword,
        category,
        metaDescription,
        body: postBody,
        seoScore: score,
        status,
      },
    });

    return NextResponse.json({ post });
  } catch (err) {
    console.error("PUT /api/posts error:", err);
    return NextResponse.json(
      { error: "Không thể cập nhật bài viết." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const id = Number(req.nextUrl.searchParams.get("id"));
    if (!id) {
      return NextResponse.json({ error: "Thiếu ID bài viết." }, { status: 400 });
    }
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/posts error:", err);
    return NextResponse.json(
      { error: "Không thể xóa bài viết." },
      { status: 500 }
    );
  }
}

