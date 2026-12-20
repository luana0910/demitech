"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Minus,
  Play,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

type BudgetTierId = "starter" | "standard" | "corp" | "ecom" | "custom";

interface BudgetDeliverable {
  id: BudgetTierId;
  range: string;
  label: string;
  idealFor: string;
  timeline: string;
  pages: string;
  techHighlights: string[];
  deliverables: string[];
  bonus: string;
}

const budgetTiers: BudgetDeliverable[] = [
  {
    id: "starter",
    range: "2.9 – 5 Tr",
    label: "Web Nhanh 24h–48h",
    idealFor: "Shop nhỏ, Spa, BĐS, Dịch vụ chạy Ads gấp",
    timeline: "24h – 48h",
    pages: "1 Landing Page dài hoặc 3–5 trang cơ bản",
    techHighlights: ["Tốc độ < 1s", "Chuẩn Mobile", "SSL miễn phí", "Gắn Pixel Ads"],
    deliverables: [
      "Chọn mẫu giao diện đẹp theo đúng ngành hàng, đổi màu & logo thương hiệu",
      "Hosting tốc độ cao + chứng chỉ bảo mật HTTPS/SSL miễn phí năm đầu",
      "Tối ưu hiển thị sắc nét trên điện thoại, máy tính bảng và laptop",
      "Gắn nút gọi Hotline, chat Zalo, Messenger & Form khách hàng lưu về điện thoại",
      "Gắn sẵn mã theo dõi Google Analytics 4, Facebook Pixel, TikTok Pixel",
      "Tối ưu SEO cơ bản (Meta Title, Description, Heading H1–H3, tốc độ tải)",
    ],
    bonus: "Tặng 1 lần chỉnh sửa nội dung miễn phí & hướng dẫn quản trị video 5 phút",
  },
  {
    id: "standard",
    range: "5 – 15 Tr",
    label: "Web Bán Hàng / Giới Thiệu Chuyên Nghiệp",
    idealFor: "Cửa hàng đang mở rộng, Công ty dịch vụ nhỏ",
    timeline: "5 – 10 ngày",
    pages: "6 – 10 trang + Chuyên mục Sản phẩm / Blog SEO",
    techHighlights: ["CMS dễ dùng", "SEO Schema", "Chấm điểm SEO live", "Hỗ trợ đa thiết bị"],
    deliverables: [
      "Toàn bộ hạng mục của gói Web Nhanh 24h–48h",
      "Tùy biến bố cục UI/UX riêng theo bộ nhận diện thương hiệu (màu sắc, font, icon)",
      "Hệ quản trị nội dung (Admin CMS) tự thêm/sửa sản phẩm, banner, bài viết SEO",
      "Trang Blog chuẩn SEO tích hợp công cụ chấm điểm SEO & xem trước Google SERP",
      "Tối ưu dữ liệu cấu trúc JSON-LD (LocalBusiness, Product, Article) giúp AI Search đọc hiểu",
      "Chèn sẵn 10 sản phẩm hoặc bài viết mẫu chuẩn SEO khi bàn giao",
    ],
    bonus: "Tặng gói tích hợp 1 hiệu ứng 3D Logo hoặc Hero nhẹ từ Kho 3D DEMITECH",
  },
  {
    id: "corp",
    range: "15 – 35 Tr",
    label: "Website Doanh Nghiệp Độc Bản",
    idealFor: "Doanh nghiệp SME, B2B, Bất động sản, Nha khoa / Thẩm mỹ",
    timeline: "2 – 3 tuần",
    pages: "10 – 20+ trang (Đa ngôn ngữ tùy chọn)",
    techHighlights: ["Figma độc quyền", "Next.js SSR", "AI Chatbot", "Bảo mật nâng cao"],
    deliverables: [
      "Thiết kế UI/UX độc quyền trên Figma từ đầu, không dùng mẫu đại trà",
      "Kiến trúc Next.js SSR/SSG chuẩn công nghệ, điểm Core Web Vitals 95–99/100",
      "Hệ thống Admin CMS quản lý Leads CRM (Mới → Đã gọi Zalo → Chốt hợp đồng)",
      "Tích hợp AI Chatbot tư vấn & thu số điện thoại khách hàng tự động 24/7",
      "Bảo mật API xác thực phiên HMAC-SHA256, chống spam form & sao lưu định kỳ",
      "Hỗ trợ viết chuẩn SEO kỹ thuật & khai báo Google Search Console + Sitemap",
    ],
    bonus: "Bảo hành kỹ thuật trọn đời + Tặng 1 buổi đào tạo vận hành SEO & Leads",
  },
  {
    id: "ecom",
    range: "35 – 65 Tr",
    label: "Web Thương Mại Điện Tử (E-Commerce)",
    idealFor: "Thương hiệu bán lẻ, Thời trang, Mỹ phẩm, Chuỗi cửa hàng",
    timeline: "4 – 5 tuần",
    pages: "Không giới hạn sản phẩm, danh mục & bộ lọc",
    techHighlights: ["Checkout 1 chạm", "Thanh toán online", "CAPI Ads", "Kho vận & CRM"],
    deliverables: [
      "Toàn bộ hạng mục Website Doanh Nghiệp Độc Bản",
      "Giỏ hàng trượt thông minh & thanh toán 1 chạm tối ưu chốt đơn trên điện thoại",
      "Tích hợp cổng thanh toán (QR VietQR/VNPay/MoMo) & đối tác giao hàng tự động",
      "Bộ lọc thuộc tính (size, màu, khoảng giá), mã giảm giá, Flash Sale & combo",
      "Gắn Conversion API (Meta/TikTok/Google) gửi dữ liệu đơn thật giúp giảm CPA",
      "Tính năng gợi ý sản phẩm liên quan bằng AI & đồng bộ đơn hàng về CRM/Sheet",
    ],
    bonus: "Tặng 1 mẫu 3D Showcase sản phẩm (Sneaker/Mỹ phẩm/Globe) từ Kho 3D",
  },
  {
    id: "custom",
    range: "Trên 65 Tr",
    label: "Web 3D Độc Bản & Hệ Thống Riêng",
    idealFor: "Tập đoàn, Dự án lớn, Web App / SaaS đặc thù",
    timeline: "6 – 10 tuần",
    pages: "Kiến trúc Micro-frontend / Full-stack tùy biến",
    techHighlights: ["3D Scrollytelling", "Adaptive FPS", "Full Source Code", "SLA 99.99%"],
    deliverables: [
      "Thiết kế kịch bản 3D WebGL Scrollytelling độc quyền theo câu chuyện thương hiệu",
      "Adaptive 3D Engine tự động tối ưu chất lượng (Cao / Vừa / Nhẹ) trên mọi thiết bị",
      "Phát triển tính năng nghiệp vụ riêng (Đặt lịch đa chi nhánh, Portal đại lý, Báo giá AI)",
      "Kiến trúc chịu tải cao trên Cloud/PostgreSQL/Supabase & tối ưu CDN toàn cầu",
      "Bàn giao 100% mã nguồn sạch (TypeScript), tài liệu kỹ thuật & hợp đồng NDA",
      "Đội ngũ kỹ sư & chuyên gia Marketing đồng hành tối ưu liên tục theo quý",
    ],
    bonus: "Ưu tiên hỗ trợ 24/7 theo SLA riêng & tặng gói kiểm thử bảo mật/hiệu năng",
  },
];

const comparisonRows = [
  {
    feature: "Thời gian bàn giao",
    express: "24h – 48h",
    corp: "2 – 3 tuần",
    ecom: "4 – 5 tuần",
    custom: "Theo yêu cầu",
  },
  {
    feature: "Thiết kế giao diện UI/UX",
    express: "Kho mẫu chuẩn ngành",
    corp: "Figma độc quyền",
    ecom: "Figma chuẩn bán lẻ",
    custom: "3D & Spatial UI riêng",
  },
  {
    feature: "Chuẩn Mobile & Tốc độ tải < 1s",
    express: true,
    corp: true,
    ecom: true,
    custom: true,
  },
  {
    feature: "Hosting, SSL bảo mật & Domain",
    express: "Tặng SSL + Hosting cơ bản",
    corp: "Cloud tốc độ cao + SSL",
    ecom: "Cloud E-Com + Backup",
    custom: "Hạ tầng riêng SLA 99.99%",
  },
  {
    feature: "Trang quản trị Admin CMS + SEO Studio",
    express: "Cơ bản",
    corp: true,
    ecom: true,
    custom: true,
  },
  {
    feature: "Gắn Pixel Ads (Google / Meta / TikTok)",
    express: true,
    corp: "Kèm GA4 Event",
    ecom: "Kèm Conversion API",
    custom: "Tracking tùy biến",
  },
  {
    feature: "Giỏ hàng, thanh toán VietQR/VNPay",
    express: false,
    corp: "Tùy chọn thêm",
    ecom: true,
    custom: true,
  },
  {
    feature: "AI Chatbot tư vấn & báo Lead Zalo/CRM",
    express: "Tùy chọn thêm",
    corp: true,
    ecom: true,
    custom: "AI huấn luyện riêng",
  },
  {
    feature: "Hiệu ứng 3D WebGL Adaptive FPS",
    express: "Chọn từ Kho 3D",
    corp: "Chọn từ Kho 3D",
    ecom: "Tặng 1 mẫu Showcase",
    custom: "Thiết kế độc bản",
  },
  {
    feature: "Bảo hành & Bàn giao mã nguồn",
    express: "12 tháng hỗ trợ",
    corp: "Bảo hành trọn đời",
    ecom: "Bảo hành trọn đời",
    custom: "100% Source Code + NDA",
  },
];

function renderCell(val: string | boolean) {
  if (val === true) {
    return <Check className="w-4 h-4 text-emerald-600 mx-auto" />;
  }
  if (val === false) {
    return <Minus className="w-4 h-4 text-slate-300 mx-auto" />;
  }
  return <span className="text-xs text-slate-700 font-medium">{val}</span>;
}

export function WebServiceClient({ expressPrice }: { expressPrice: string }) {
  const [demiWidth, setDemiWidth] = useState("16%");
  const [legacyWidth, setLegacyWidth] = useState("90%");
  const [demiLabel, setDemiLabel] = useState("0.68s • Điểm 99/100");
  const [legacyLabel, setLegacyLabel] = useState("4.20s • Điểm 48/100");
  const [running, setRunning] = useState(false);

  const [activeBudgetId, setActiveBudgetId] = useState<BudgetTierId>("starter");
  const activeBudget =
    budgetTiers.find((t) => t.id === activeBudgetId) || budgetTiers[0];

  const runSpeedBenchmark = () => {
    if (running) return;
    setRunning(true);
    setDemiWidth("0%");
    setLegacyWidth("0%");
    setDemiLabel("Đang đo...");
    setLegacyLabel("Đang đo...");

    requestAnimationFrame(() => {
      setTimeout(() => {
        setDemiWidth("16%");
        setDemiLabel("0.68s • Điểm 99/100");
      }, 260);

      setTimeout(() => {
        setLegacyWidth("90%");
        setLegacyLabel("4.20s • Điểm 48/100");
        setRunning(false);
      }, 700);
    });
  };

  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
          DỊCH VỤ THIẾT KẾ WEB &amp; WEB NHANH 24H–48H
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Làm Web nhanh giá rẻ 24h–48h &amp; Hệ thống Web Doanh nghiệp
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Minh bạch 100% những hạng mục bạn nhận được theo từng mức ngân sách.
          Tất cả website đều xây trên nền tảng chuẩn công nghệ Next.js tốc độ
          cao, chuẩn SEO Google &amp; tương thích hiệu ứng 3D thông minh.
        </p>
      </div>

      {/* Interactive PageSpeed Benchmark Simulator */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-12 border border-brandRed/25">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs text-brandRed uppercase tracking-wider">
              LIVE BENCHMARK DEMO
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              So sánh tốc độ tải trang thực tế
            </h2>
          </div>
          <button
            onClick={runSpeedBenchmark}
            className="btn-glow px-5 py-2.5 rounded-full text-xs font-semibold text-white inline-flex items-center gap-2 self-start"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Chạy kiểm thử tốc độ</span>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-900 font-semibold">
                DEMITECH Web Architecture (Next.js SSR + Lazy 3D)
              </span>
              <span className="text-brandRed font-bold">{demiLabel}</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-slate-800 to-brandRed rounded-full transition-all duration-700"
                style={{ width: demiWidth }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-500">
                Website giá rẻ thông thường (Code nặng, nhiều plugin lỗi)
              </span>
              <span className="text-slate-500">{legacyLabel}</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className="h-full bg-slate-400 rounded-full transition-all duration-1000"
                style={{ width: legacyWidth }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE BUDGET -> DELIVERABLES EXPLORER */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-14 border border-brandRed/30">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs text-brandRed uppercase tracking-widest flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5" />
              <span>XEM CHI TIẾT BÀN GIAO THEO MỨC GIÁ</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Bạn có ngân sách bao nhiêu? Xem ngay những gì bạn nhận được
            </h2>
          </div>
          <Link
            href="/bao-gia"
            className="text-xs font-semibold text-brandRed hover:underline"
          >
            Tự chọn gói &amp; hiệu ứng 3D tại Báo giá &rarr;
          </Link>
        </div>

        {/* Budget pills */}
        <div className="flex flex-wrap gap-2 mb-7">
          {budgetTiers.map((tier) => {
            const active = tier.id === activeBudgetId;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveBudgetId(tier.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? "bg-brandRed text-white border-brandRed shadow-md"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-brandRed/40 hover:bg-white"
                }`}
              >
                <span className="font-mono">{tier.range}</span>
                <span className="hidden sm:inline opacity-90">
                  {" "}
                  — {tier.label.split(" ").slice(0, 2).join(" ")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active budget deliverables detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-slate-50/80 rounded-2xl p-5 sm:p-7 border border-slate-200">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="font-mono text-xs text-brandRed font-bold bg-red-50 border border-brandRed/25 px-3 py-1 rounded-full">
                Ngân sách: {activeBudget.range}
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-3">
                {activeBudget.label}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Phù hợp: <strong className="text-slate-900">{activeBudget.idealFor}</strong>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Thời gian
                </div>
                <div className="font-display font-bold text-brandRed text-base mt-0.5">
                  {activeBudget.timeline}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Quy mô trang
                </div>
                <div className="text-xs font-semibold text-slate-900 mt-0.5">
                  {activeBudget.pages}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeBudget.techHighlights.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-mono text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-red-50 border border-brandRed/20 text-xs text-slate-800 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-brandRed shrink-0 mt-0.5" />
              <span>
                <strong className="text-brandRed">Quà tặng kèm:</strong>{" "}
                {activeBudget.bonus}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/bao-gia"
                className="btn-glow px-5 py-2.5 rounded-xl text-xs font-semibold text-white"
              >
                Lập dự toán với mức giá này &rarr;
              </Link>
              <Link
                href="/kho-3d"
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brandRed text-xs font-semibold text-slate-800 transition-colors"
              >
                Chọn hiệu ứng 3D
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
            <div className="font-mono text-xs text-slate-500 uppercase mb-4 flex items-center justify-between">
              <span>DANH SÁCH HẠNG MỤC BẠN NHẬN ĐƯỢC</span>
              <span className="text-emerald-600 font-semibold">
                {activeBudget.deliverables.length} hạng mục
              </span>
            </div>
            <ul className="space-y-3">
              {activeBudget.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4 Web Service Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        <div className="glass-card rounded-3xl p-6 flex flex-col border-brandRed/50 relative bg-gradient-to-b from-red-50/70 to-white">
          <span className="absolute top-4 right-4 font-mono text-[10px] bg-brandRed text-white px-2.5 py-1 rounded-full font-bold">
            24H – 48H
          </span>
          <span className="font-mono text-xs text-brandRed mb-2">
            SIÊU TỐC GIÁ RẺ
          </span>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
            Web Nhanh 24h–48h
          </h3>
          <div className="font-display text-2xl font-bold text-brandRed mb-3">
            {expressPrice}
          </div>
          <p className="text-slate-600 text-xs leading-relaxed mb-5">
            Phù hợp Shop, Dịch vụ, Landing Page chạy quảng cáo cần lên sóng ngay
            lập tức.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700 mb-7 flex-1">
            {[
              "Hoàn thiện & bàn giao sau 24h–48h",
              "Giao diện đẹp, chuẩn Mobile & SEO",
              "Tặng chứng chỉ bảo mật SSL + Hosting",
              "Gắn nút Zalo, Hotline & Pixel Ads",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brandRed shrink-0" /> {item}
              </li>
            ))}
          </ul>
          <Link
            href="/bao-gia"
            className="w-full btn-glow py-3 rounded-xl text-xs font-semibold text-white text-center"
          >
            Đặt làm Web 24h–48h &rarr;
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-6 flex flex-col">
          <span className="font-mono text-xs text-slate-500 mb-2">
            CORPORATE
          </span>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
            Website Doanh Nghiệp
          </h3>
          <div className="font-display text-2xl font-bold text-slate-900 mb-3">
            Từ 15 – 35 Tr
          </div>
          <p className="text-slate-600 text-xs leading-relaxed mb-5">
            Định vị thương hiệu uy tín, giao diện thiết kế riêng và tối ưu SEO
            toàn diện.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700 mb-7 flex-1">
            {[
              "Thiết kế UI/UX Figma độc quyền",
              "CMS quản lý Leads & SEO Studio",
              "Tích hợp AI Chatbot trực 24/7",
              "Bảo hành kỹ thuật trọn đời",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brandRed shrink-0" /> {item}
              </li>
            ))}
          </ul>
          <Link
            href="/bao-gia"
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-brandRed text-xs font-semibold text-white transition-all text-center"
          >
            Dự toán gói này &rarr;
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-6 flex flex-col">
          <span className="font-mono text-xs text-brandRed mb-2">
            E-COMMERCE
          </span>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
            Web Thương Mại Điện Tử
          </h3>
          <div className="font-display text-2xl font-bold text-slate-900 mb-3">
            Từ 35 – 65 Tr
          </div>
          <p className="text-slate-600 text-xs leading-relaxed mb-5">
            Tối ưu mua hàng 1 chạm, tích hợp thanh toán, vận chuyển và đồng bộ
            quảng cáo.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700 mb-7 flex-1">
            {[
              "Giỏ hàng & Checkout dưới 1s",
              "Cổng VietQR/VNPay & giao vận",
              "Gắn sẵn Tracking & Conversion API",
              "Gợi ý sản phẩm bằng AI",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brandRed shrink-0" /> {item}
              </li>
            ))}
          </ul>
          <Link
            href="/bao-gia"
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-brandRed text-xs font-semibold text-white transition-all text-center"
          >
            Dự toán gói này &rarr;
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-6 flex flex-col">
          <span className="font-mono text-xs text-slate-500 mb-2">
            CUSTOM &amp; 3D
          </span>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
            Web 3D &amp; Hệ Thống Riêng
          </h3>
          <div className="font-display text-2xl font-bold text-slate-900 mb-3">
            Theo yêu cầu
          </div>
          <p className="text-slate-600 text-xs leading-relaxed mb-5">
            Phát triển Web 3D tương tác (WebGL), cổng khách hàng hoặc Web App
            đặc thù.
          </p>
          <ul className="space-y-2.5 text-xs text-slate-700 mb-7 flex-1">
            {[
              "Đồ họa 3D Scrollytelling tương tác",
              "Adaptive FPS cho thiết bị yếu",
              "Tích hợp AI Chatbot & API nội bộ",
              "Bàn giao toàn bộ mã nguồn",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brandRed shrink-0" /> {item}
              </li>
            ))}
          </ul>
          <Link
            href="/bao-gia"
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-brandRed text-xs font-semibold text-white transition-all text-center"
          >
            Dự toán gói này &rarr;
          </Link>
        </div>
      </div>

      {/* Detailed Feature Comparison Matrix */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-14 overflow-hidden border border-slate-200">
        <div className="mb-6">
          <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
            BẢNG SO SÁNH CHI TIẾT
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Đối chiếu quyền lợi giữa 4 gói thiết kế Website
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-3.5 px-4 font-display text-xs sm:text-sm font-bold text-slate-900">
                  Hạng mục bàn giao
                </th>
                <th className="py-3.5 px-3 text-center font-display text-xs sm:text-sm font-bold text-brandRed">
                  Web Nhanh 24h–48h
                </th>
                <th className="py-3.5 px-3 text-center font-display text-xs sm:text-sm font-bold text-slate-900">
                  Doanh Nghiệp
                </th>
                <th className="py-3.5 px-3 text-center font-display text-xs sm:text-sm font-bold text-slate-900">
                  E-Commerce
                </th>
                <th className="py-3.5 px-3 text-center font-display text-xs sm:text-sm font-bold text-slate-900">
                  Web 3D &amp; Riêng
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {row.feature}
                  </td>
                  <td className="py-3 px-3 text-center bg-red-50/25">
                    {renderCell(row.express)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {renderCell(row.corp)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {renderCell(row.ecom)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {renderCell(row.custom)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modern Tech Stack Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            icon: Code2,
            title: "Next.js 15 + TypeScript",
            desc: "Kiến trúc SSR/SSG giúp Google lập chỉ mục tức thì, an toàn kiểu dữ liệu và dễ mở rộng về sau.",
          },
          {
            icon: Layers,
            title: "Three.js Adaptive 3D",
            desc: "Hoạt ảnh 3D mượt mà 60fps, tự động giảm tải khi máy yếu nên không bao giờ gây đứng trang.",
          },
          {
            icon: ShieldCheck,
            title: "Bảo mật & Sao lưu",
            desc: "Chứng chỉ SSL/HTTPS, xác thực Admin HMAC-SHA256, chống dò mật khẩu và bảo vệ API đầy đủ.",
          },
          {
            icon: Globe,
            title: "SEO & AI Search Ready",
            desc: "Metadata động, OpenGraph, Canonical URL, JSON-LD Schema chuẩn giúp tăng thứ hạng tìm kiếm.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="glass-card rounded-3xl p-6">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-brandRed" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
