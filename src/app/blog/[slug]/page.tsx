import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { evaluateSEO, formatMarkdownBody } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") {
    return { title: "Bài viết không tồn tại" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://demitech.vn";
  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: [post.keyword, post.category, "DEMITECH"],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url: canonicalUrl,
      siteName: "DEMITECH",
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const seoInfo = evaluateSEO(
    post.keyword,
    post.title,
    post.metaDescription,
    post.body
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://demitech.vn";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    keywords: post.keyword,
    articleSection: post.category,
    wordCount: seoInfo.wordCount,
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: "DEMITECH",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "DEMITECH",
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <article className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-brandRed mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại danh sách Blog SEO</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-brandRed/25 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-brandRed bg-red-50 px-3 py-1 rounded-full">
              {post.category} &bull; {post.publishedDate}
            </span>
            <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {seoInfo.readingTimeMin} phút đọc
              &bull; {seoInfo.wordCount} từ
            </span>
          </div>
          <span className="font-mono text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            Điểm chuẩn SEO: {post.seoScore}/100
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 italic border-b border-slate-200 pb-5">
          {post.metaDescription}
        </p>

        {/* Auto-generated Table of Contents for long articles */}
        {seoInfo.headings.length >= 2 && (
          <nav
            aria-label="Mục lục bài viết"
            className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200"
          >
            <div className="font-display text-sm font-bold text-slate-900 mb-2.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brandRed" />
              <span>Nội dung chính trong bài</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {seoInfo.headings.map((h) => (
                <li
                  key={`${h.level}-${h.anchor}`}
                  className={h.level === 3 ? "pl-5 text-slate-600" : "font-medium text-slate-800"}
                >
                  <a
                    href={`#${h.anchor}`}
                    className="hover:text-brandRed transition-colors"
                  >
                    {h.level === 2 ? "• " : "– "}
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div
          className="text-sm sm:text-base text-slate-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatMarkdownBody(post.body) }}
        />

        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-slate-500">
            Từ khóa SEO:{" "}
            <strong className="text-brandRed">{post.keyword}</strong>
          </span>
          <Link
            href="/bao-gia"
            className="btn-glow px-5 py-2.5 rounded-xl text-xs font-semibold text-white"
          >
            Nhận tư vấn Web 24h–48h &amp; Marketing &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
