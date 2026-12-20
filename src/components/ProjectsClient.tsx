"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

type ProjectCategory = "all" | "web" | "aimarketing" | "combo";

const projects = [
  {
    id: 1,
    category: "combo",
    badge: "COMBO WEB + MARKETING",
    metric: "+310% Chuyển đổi",
    title: "Vanguard Capital — Cổng Đầu Tư Tài Chính",
    challenge: "Hệ thống cũ thiếu tin cậy, chi phí tìm kiếm nhà đầu tư cao.",
    solution:
      "Xây dựng Web tốc độ 0.6s kết hợp quảng cáo Google & Meta tối ưu tệp khách hàng VIP.",
    tags: "0.6s Load • -40% CPA • +12,000 Tài khoản mới",
    accentRed: true,
  },
  {
    id: 2,
    category: "combo",
    badge: "COMBO WEB + MARKETING",
    metric: "ROAS 6.8x",
    title: "Lumina Luxury — Thương Mại Điện Tử Cao Cấp",
    challenge: "Tỷ lệ bỏ giỏ hàng cao, quảng cáo kém hiệu quả.",
    solution:
      "Tái thiết kế Web bán hàng 1 chạm + chạy phễu quảng cáo đa kênh tối ưu AI.",
    tags: "4.8% Conversion Rate • -42% Chi phí đơn hàng",
    accentRed: true,
  },
  {
    id: 3,
    category: "aimarketing",
    badge: "DỊCH VỤ MARKETING",
    metric: "+420% Organic & AI Traffic",
    title: "Nova MedTech — Hệ Thống Phòng Khám Quốc Tế",
    challenge:
      "Phụ thuộc 100% vào quảng cáo trả phí, nhân sự trực page quá tải.",
    solution:
      "SEO Tổng thể 1,200+ từ khóa chuyên ngành kết hợp AI Chatbot đặt lịch tự động 24/7.",
    tags: "Top 1–3 Google & AI Search • 1,850 Lịch hẹn/tháng",
    accentRed: false,
  },
  {
    id: 4,
    category: "web",
    badge: "WEB NHANH 24H–48H",
    metric: "Bàn giao trong 36 giờ",
    title: "Krono Land & Interior — Landing Page Dự Án",
    challenge:
      "Cần ra mắt website giới thiệu dự án trong vòng 2 ngày để kịp chiến dịch mở bán.",
    solution:
      "Triển khai gói Web Nhanh 24h–48h tích hợp form nhận báo giá & Zalo chốt khách tức thì.",
    tags: "36 Giờ Hoàn Thiện • Chuẩn Mobile & Pixel Ads",
    accentRed: true,
  },
];

export function ProjectsClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPct, setSliderPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const updatePos = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(5, Math.min(95, pct));
    setSliderPct(pct);
  };

  const filtered = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
          DỰ ÁN THỰC CHIẾN &amp; HIỆU QUẢ ĐO LƯỜNG
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Dự án tiêu biểu &amp; So sánh Trước / Sau khi tối ưu
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Kéo thanh trượt tương tác bên dưới để trực tiếp so sánh sự lột xác về
          giao diện, tốc độ tải trang và tỷ lệ chốt đơn khi triển khai cùng
          DEMITECH.
        </p>
      </div>

      {/* Interactive Before / After Comparison Slider */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-14 border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <span className="font-mono text-xs text-brandRed uppercase tracking-wider">
              SO SÁNH TRỰC QUAN BEFORE / AFTER
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Case Study: Nâng cấp Website &amp; Phễu bán hàng Lumina
            </h2>
          </div>
          <div className="font-mono text-xs text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
            &larr; Kéo thanh trượt ở giữa để so sánh &rarr;
          </div>
        </div>

        <div
          ref={containerRef}
          onMouseDown={(e) => {
            setDragging(true);
            updatePos(e.clientX);
          }}
          onMouseMove={(e) => {
            if (dragging) updatePos(e.clientX);
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onTouchStart={(e) => {
            setDragging(true);
            if (e.touches[0]) updatePos(e.touches[0].clientX);
          }}
          onTouchMove={(e) => {
            if (dragging && e.touches[0]) updatePos(e.touches[0].clientX);
          }}
          onTouchEnd={() => setDragging(false)}
          className="before-after-container relative w-full h-[360px] sm:h-[420px] rounded-2xl border border-slate-200 bg-white cursor-ew-resize"
        >
          {/* AFTER LAYER */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-slate-50 p-6 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold bg-brandRed text-white px-3 py-1 rounded-full">
                SAU KHI DEMITECH TRIỂN KHAI
              </span>
              <span className="font-mono text-xs text-brandRed font-bold">
                Load: 0.7s • PageSpeed 99
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-auto">
              <div>
                <div className="font-mono text-xs text-brandRed mb-2">
                  GIAO DIỆN HIỆN ĐẠI • TỐC ĐỘ DƯỚI 1S • AI CHATBOT 24/7
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                  Thiết kế sắc nét, chuẩn Mobile, chốt đơn chỉ với 1 chạm
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Đồng bộ quảng cáo đa kênh &amp; tự động chăm sóc khách hàng
                  giúp tăng gấp 4 lần đơn hàng thực tế.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-brandRed/30 shadow-sm">
                  <div className="font-display text-3xl font-bold text-brandRed">
                    4.8%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Tỷ lệ chốt đơn (CR)
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-display text-3xl font-bold text-slate-900">
                    +300%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Doanh thu trực tuyến
                  </div>
                </div>
              </div>
            </div>

            <div className="font-mono text-[11px] text-brandRed font-semibold">
              &bull; Tỷ lệ khách thoát trang giảm từ 74% xuống còn 26%
            </div>
          </div>

          {/* BEFORE LAYER */}
          <div
            className="absolute inset-0 bg-slate-200 p-6 sm:p-10 flex flex-col justify-between border-r-2 border-slate-900"
            style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold bg-slate-700 text-white px-3 py-1 rounded-full">
                TRƯỚC KHI TỐI ƯU (WEB CŨ)
              </span>
              <span className="font-mono text-xs text-slate-600">
                Load: 4.8s • PageSpeed 41
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-auto">
              <div>
                <div className="font-mono text-xs text-slate-500 mb-2">
                  MẪU CŨ • BỐ CỤC RỐI RẮM • LỖI HIỂN THỊ ĐIỆN THOẠI
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-700 mb-3">
                  Tải trang chậm, khách hàng thoát ngay khi bấm từ quảng cáo vào
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Không gắn tracking đo lường, tốn tiền chạy quảng cáo nhưng
                  không ra đơn.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/70 border border-slate-300">
                  <div className="font-display text-3xl font-bold text-slate-600">
                    1.2%
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Tỷ lệ chốt đơn thấp
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/70 border border-slate-300">
                  <div className="font-display text-3xl font-bold text-slate-600">
                    74%
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Tỷ lệ thoát trang cao
                  </div>
                </div>
              </div>
            </div>

            <div className="font-mono text-[11px] text-slate-600">
              &bull; Mất 65% khách hàng di động do thời gian chờ tải quá 4 giây
            </div>
          </div>

          {/* Draggable Divider Handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-slate-900 cursor-ew-resize z-20"
            style={{ left: `${sliderPct}%` }}
          >
            <div className="w-10 h-10 rounded-full bg-brandRed text-white border-2 border-white shadow-xl flex items-center justify-center absolute top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mb-8">
        {[
          { key: "all" as ProjectCategory, label: "Tất cả (4)" },
          { key: "web" as ProjectCategory, label: "Dịch vụ Web" },
          { key: "aimarketing" as ProjectCategory, label: "Dịch vụ Marketing" },
          { key: "combo" as ProjectCategory, label: "Combo Web + Marketing" },
        ].map((btn) => (
          <button
            key={btn.key}
            onClick={() => setFilter(btn.key)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              filter === btn.key
                ? "bg-brandRed text-white"
                : "glass-card text-slate-700 hover:text-slate-900"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Case Study Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="glass-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-3">
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full ${
                  p.accentRed
                    ? "text-brandRed bg-red-50 border border-brandRed/20"
                    : "text-slate-800 bg-slate-100"
                }`}
              >
                {p.badge}
              </span>
              <span className="font-mono text-xs text-slate-900 font-bold">
                {p.metric}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
              {p.title}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              <strong className="text-slate-900">Thách thức:</strong>{" "}
              {p.challenge}
              <br />
              <strong className="text-slate-900">
                Giải pháp DEMITECH:
              </strong>{" "}
              {p.solution}
            </p>
            <div className="font-mono text-xs text-brandRed">{p.tags}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
