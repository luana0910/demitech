"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Layers,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  BUTTON_STYLES,
  EFFECTS_CATALOG,
  type EffectCatalogItem,
} from "@/lib/effects-catalog";
import { useScene3D } from "./Scene3DContext";
import { useToast } from "./ToastContext";

interface WebOption {
  id: string;
  label: string;
  desc: string;
  value: number;
  weeks: number;
  isExpress?: boolean;
  priceTag?: string;
}

const webOptions: WebOption[] = [
  {
    id: "none",
    label: "Chưa cần làm Web mới",
    desc: "Chỉ sử dụng dịch vụ Marketing / AI",
    value: 0,
    weeks: 0,
  },
  {
    id: "express",
    label: "Web Nhanh 24h–48h (Giá tiết kiệm)",
    desc: "Bàn giao 24h–48h, chuẩn Mobile & Ads",
    value: 2.9,
    weeks: 0,
    isExpress: true,
    priceTag: "~2.9 Tr",
  },
  {
    id: "corp",
    label: "Web Doanh Nghiệp Độc Bản",
    desc: "UI/UX thiết kế riêng, chuẩn SEO, 2–3 tuần",
    value: 20,
    weeks: 2,
    priceTag: "~20 Tr",
  },
  {
    id: "ecom",
    label: "Nền tảng E-Commerce / Web App",
    desc: "Thanh toán online, đồng bộ kho, 4–5 tuần",
    value: 45,
    weeks: 4,
    priceTag: "~45 Tr",
  },
];

const marketingAddons = [
  {
    id: "ads",
    label: "Chạy Quảng cáo đa kênh (Google / Meta / TikTok)",
    desc: "Setup chiến dịch, tối ưu đấu thầu AI & đo lường chuyển đổi ra đơn",
    value: 6,
    weeks: 0,
    priceTag: "+6 Tr",
  },
  {
    id: "seo",
    label: "Dịch vụ SEO Tổng thể & AI Search (GEO)",
    desc: "Đưa từ khóa lên Top Google bền vững & tăng traffic tự nhiên",
    value: 10,
    weeks: 2,
    priceTag: "+10 Tr",
  },
  {
    id: "chatbot",
    label: "AI Chatbot chốt đơn 24/7 trên Web & Zalo",
    desc: "Tự động báo giá, tư vấn khách hàng & gửi Lead về điện thoại",
    value: 4,
    weeks: 0,
    priceTag: "+4 Tr",
  },
];

const threeDAddon = {
  id: "3d",
  label: "Hiệu ứng 3D WebGL Scrollytelling toàn trang",
  desc: "Hiệu ứng cuộn 3D tạo ấn tượng thương hiệu cao cấp như trang chủ này",
  value: 18,
  weeks: 2,
  priceTag: "+18 Tr",
};

export function EstimatorClient() {
  const { showToast } = useToast();
  const {
    selectedEffects,
    addEffectToQuote,
    removeEffectFromQuote,
    clearEffectsQuote,
    hasEffectInQuote,
  } = useScene3D();

  const [selectedWebId, setSelectedWebId] = useState("express");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quickAddRecommended = (tpl: EffectCatalogItem) => {
    const btn =
      BUTTON_STYLES.find((b) => b.id === tpl.defaultButtonId) ||
      BUTTON_STYLES[0];
    addEffectToQuote({
      id: tpl.id,
      title: tpl.title,
      industry: tpl.industry,
      price: tpl.price,
      extraDays: tpl.extraDays,
      extraWeeks: tpl.extraWeeks,
      buttonStyleId: btn.id,
      buttonStyleName: btn.name,
      particleDensity: "medium",
    });
    showToast(
      "Đã thêm hiệu ứng đề xuất!",
      `"${tpl.title}" (${tpl.priceLabel}) đã được cộng vào dự toán.`
    );
  };

  const webOption =
    webOptions.find((o) => o.id === selectedWebId) || webOptions[1];
  const allAddons = [...marketingAddons, threeDAddon];
  const activeAddons = allAddons.filter((a) => selectedAddons.includes(a.id));

  let totalBudget = webOption.value;
  let totalWeeks = webOption.weeks;
  const items: { label: string; cost: string; sub?: string }[] = [
    {
      label: webOption.label,
      cost: webOption.value === 0 ? "0 Tr" : `~${webOption.value} Tr`,
    },
  ];

  // Add selected 3D effects from Kho 3D automatically!
  selectedEffects.forEach((eff) => {
    totalBudget += eff.price;
    totalWeeks += eff.extraWeeks;
    items.push({
      label: `3D: ${eff.title}`,
      sub: `Button: ${eff.buttonStyleName} • Hạt: ${
        eff.particleDensity === "low"
          ? "Ít"
          : eff.particleDensity === "medium"
          ? "Vừa"
          : "Dày"
      }`,
      cost: `+${eff.price} Tr`,
    });
  });

  activeAddons.forEach((a) => {
    totalBudget += a.value;
    totalWeeks += a.weeks;
    items.push({ label: a.label, cost: `+${a.value} Tr` });
  });

  let timeText = "Triển khai ngay";
  if (totalWeeks === 0 && webOption.isExpress && selectedEffects.length === 0) {
    timeText = "24h – 48h";
  } else if (totalWeeks === 0 && webOption.isExpress && selectedEffects.length > 0) {
    timeText = "48h – 72h";
  } else if (totalWeeks > 0) {
    const minW = Math.max(1, totalWeeks);
    const maxW = minW + 1;
    timeText = webOption.isExpress
      ? `48h + ${minW} Tuần`
      : `${minW}–${maxW} Tuần`;
  }

  let budgetText = "Tư vấn miễn phí";
  if (totalBudget > 0) {
    const maxB = Math.round(totalBudget * 1.15 * 10) / 10;
    const roundedTotal = Math.round(totalBudget * 10) / 10;
    budgetText = `${roundedTotal} – ${maxB} Tr`;
  }

  // Recommend effects from Kho 3D that are NOT yet selected
  const recommendedEffects = EFFECTS_CATALOG.filter(
    (e) =>
      !hasEffectInQuote(e.id) &&
      (selectedWebId === "none" ||
        e.recommendedForWebIds.includes(selectedWebId))
  ).slice(0, 3);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);

    try {
      const effectsText = selectedEffects.length
        ? ` | Kho 3D: ${selectedEffects
            .map((e) => `${e.title} (${e.buttonStyleName})`)
            .join(", ")}`
        : "";
      const summary =
        items.map((i) => i.label).join(" + ") + effectsText;
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          need: `Dự toán (${budgetText}): ${summary}`,
          source: "Bảng dự toán",
          budget: budgetText,
        }),
      });
      if (!res.ok) throw new Error("Failed");

      showToast(
        "Đã gửi bảng dự toán chi tiết!",
        "Chuyên viên DEMITECH đang gửi mẫu giao diện, hiệu ứng 3D đã chọn & báo giá chi tiết tới Zalo/SĐT của bạn."
      );
      setName("");
      setPhone("");
    } catch {
      showToast("Lỗi gửi yêu cầu", "Vui lòng thử lại sau ít phút.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
          BÁO GIÁ WEB NHANH 24H–48H &amp; DỰ TOÁN MARKETING
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Công cụ tự dự toán gói Web, Hiệu ứng 3D &amp; Marketing
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Mọi hiệu ứng bạn thêm từ{" "}
          <Link href="/kho-3d" className="text-brandRed font-semibold hover:underline">
            Kho 3D
          </Link>{" "}
          sẽ tự động xuất hiện tại đây để tính chi phí &amp; thời gian chính xác.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* AUTO-PROPOSED 3D EFFECTS FROM KHO 3D */}
          <div className="glass-card rounded-3xl p-6 border border-brandRed/30 bg-gradient-to-br from-red-50/40 via-white to-white">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <div className="font-mono text-xs text-brandRed flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ĐỀ XUẤT TỪ KHO 3D</span>
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Hiệu ứng 3D &amp; Phối Button tích hợp
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {selectedEffects.length > 0 && (
                  <button
                    type="button"
                    onClick={clearEffectsQuote}
                    className="text-xs font-mono text-slate-500 hover:text-brandRed inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa hết</span>
                  </button>
                )}
                <Link
                  href="/kho-3d"
                  className="px-3 py-1.5 rounded-full bg-slate-900 hover:bg-brandRed text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Mở Kho 3D</span>
                </Link>
              </div>
            </div>

            {selectedEffects.length > 0 ? (
              <div className="space-y-2.5 mb-5">
                {selectedEffects.map((eff) => (
                  <div
                    key={eff.id}
                    className="p-3.5 rounded-2xl bg-white border border-brandRed/30 flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 truncate">
                        {eff.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {eff.industry} • Button:{" "}
                        <strong className="text-slate-800">
                          {eff.buttonStyleName}
                        </strong>{" "}
                        • {eff.extraDays}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs font-bold text-brandRed">
                        +{eff.price} Tr
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEffectFromQuote(eff.id)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-brandRed transition-colors"
                        title="Gỡ hiệu ứng này"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-xs sm:text-sm text-slate-600 mb-5">
                Bạn chưa thêm hiệu ứng nào từ Kho 3D. Có thể chọn nhanh một mẫu
                gợi ý phù hợp bên dưới hoặc vào{" "}
                <Link
                  href="/kho-3d"
                  className="text-brandRed font-semibold hover:underline"
                >
                  Kho 3D
                </Link>{" "}
                để xem mô hình xoay trực tiếp.
              </div>
            )}

            {recommendedEffects.length > 0 && (
              <div>
                <div className="font-mono text-[11px] text-slate-500 uppercase mb-2.5">
                  Gợi ý thêm nhanh cho gói {webOption.label}:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {recommendedEffects.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => quickAddRecommended(tpl)}
                      className="p-3 rounded-xl bg-white hover:bg-red-50/50 border border-slate-200 hover:border-brandRed/40 text-left transition-all flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="text-[11px] font-mono text-brandRed font-semibold">
                          {tpl.industry}
                        </div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1">
                          {tpl.title}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-600">{tpl.priceLabel}</span>
                        <span className="text-brandRed font-bold inline-flex items-center gap-0.5">
                          <Plus className="w-3 h-3" /> Thêm
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Website Platform */}
          <div className="glass-card rounded-3xl p-6">
            <div className="font-mono text-xs text-brandRed mb-1">
              GÓI WEBSITE
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
              Chọn gói Dịch vụ Thiết kế Web
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {webOptions.map((opt) => {
                const checked = selectedWebId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedWebId(opt.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      checked
                        ? "border-brandRed bg-red-50/70 shadow-sm"
                        : "border-slate-200 bg-slate-50/70 hover:bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm text-slate-900">
                        {opt.label}
                      </span>
                      {opt.priceTag && (
                        <span
                          className={`font-mono text-xs font-bold ${
                            opt.isExpress ? "text-brandRed" : "text-slate-900"
                          }`}
                        >
                          {opt.priceTag}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Marketing & AI Modules */}
          <div className="glass-card rounded-3xl p-6">
            <div className="font-mono text-xs text-brandRed mb-1">
              TĂNG TRƯỞNG &amp; TỰ ĐỘNG HÓA
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
              Chọn Dịch vụ Marketing &amp; AI (Có thể chọn nhiều)
            </h2>
            <div className="space-y-3">
              {marketingAddons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between transition-all ${
                      checked
                        ? "border-brandRed bg-red-50/70"
                        : "border-slate-200 bg-slate-50/70 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm text-slate-900">
                        {addon.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {addon.desc}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-brandRed font-semibold ml-3 shrink-0">
                      {addon.priceTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full-site 3D WebGL */}
          <div className="glass-card rounded-3xl p-6">
            <div className="font-mono text-xs text-slate-500 mb-1">
              TRẢI NGHIỆM ĐỘC BẢN
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
              Nâng cấp 3D Scrollytelling toàn trang
            </h2>
            <button
              type="button"
              onClick={() => toggleAddon(threeDAddon.id)}
              className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between transition-all ${
                selectedAddons.includes(threeDAddon.id)
                  ? "border-slate-900 bg-slate-100"
                  : "border-slate-200 bg-slate-50/70 hover:bg-white"
              }`}
            >
              <div>
                <div className="font-semibold text-sm text-slate-900">
                  {threeDAddon.label}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {threeDAddon.desc}
                </div>
              </div>
              <span className="font-mono text-xs text-slate-900 font-semibold ml-3 shrink-0">
                {threeDAddon.priceTag}
              </span>
            </button>
          </div>
        </div>

        {/* Sticky Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-brandRed/30">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-brandRed uppercase tracking-wider font-semibold">
                BẢNG DỰ TOÁN TẠM TÍNH
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-brandRed animate-pulse" />
            </div>

            <div className="space-y-2.5 pb-5 mb-5 border-b border-slate-200 text-xs sm:text-sm text-slate-700">
              {items.map((it, idx) => (
                <div
                  key={`${it.label}-${idx}`}
                  className="flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-slate-800">&bull; {it.label}</div>
                    {it.sub && (
                      <div className="text-[11px] font-mono text-slate-400 pl-3">
                        {it.sub}
                      </div>
                    )}
                  </div>
                  <span className="font-mono text-xs text-brandRed font-semibold shrink-0">
                    {it.cost}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500 mb-1">
                  Thời gian dự kiến
                </div>
                <div className="font-display text-2xl font-bold text-brandRed">
                  {timeText}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-red-50/70 border border-brandRed/25">
                <div className="text-xs text-slate-600 mb-1">
                  Ngân sách ước tính
                </div>
                <div className="font-display text-2xl font-bold text-slate-900">
                  {budgetText}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tên của bạn / Tên Shop / Công ty *"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandRed"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại / Zalo nhận mẫu & báo giá *"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandRed"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-glow py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <FileText className="w-4 h-4" />
                <span>
                  {submitting
                    ? "Đang gửi..."
                    : "Nhận mẫu giao diện & báo giá chi tiết"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
