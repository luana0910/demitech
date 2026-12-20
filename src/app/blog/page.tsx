import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Kiến thức Thiết kế Web Chuẩn SEO, Marketing AI",
  description:
    "Tổng hợp kiến thức thiết kế Web nhanh 24h–48h, SEO tổng thể, AI Search (GEO) và chiến lược Marketing thực chiến từ DEMITECH.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-3xl">
          <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
            BLOG &amp; GÓC NHÌN CHUYÊN SÂU // CHUẨN SEO GOOGLE
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-3">
            Kiến thức Thiết kế Web &amp; Chiến lược Marketing Thực chiến
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Tổng hợp bài viết chuyên sâu về làm Web siêu tốc, tối ưu SEO Google
            &amp; AI Search từ đội ngũ chuyên gia{" "}
            <strong className="text-slate-900">DEMITECH</strong>.
          </p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-500">
          Chưa có bài viết nào được xuất bản.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] text-brandRed bg-red-50 border border-brandRed/25 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-600 font-semibold">
                    SEO {post.seoScore}/100
                  </span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="font-display text-xl font-bold text-slate-900 mb-2.5 group-hover:text-brandRed transition-colors leading-snug">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                  {post.metaDescription}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="font-mono text-[11px] text-slate-400">
                  {post.publishedDate}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-slate-900 hover:text-brandRed inline-flex items-center gap-1"
                >
                  <span>Đọc bài viết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
