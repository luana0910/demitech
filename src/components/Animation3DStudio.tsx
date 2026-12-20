"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  Cpu,
  Globe2,
  Layers,
  MousePointerClick,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Wand2,
  Zap,
} from "lucide-react";
import {
  BUTTON_STYLES,
  EFFECTS_CATALOG,
  type EffectCatalogItem,
  type IndustryTemplateId,
} from "@/lib/effects-catalog";
import { useScene3D } from "./Scene3DContext";
import { useToast } from "./ToastContext";

const LazyIndustry3DCanvas = dynamic(
  () =>
    import("./Industry3DCanvas").then((mod) => ({
      default: mod.Industry3DCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[280px] sm:h-[320px] rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xs font-mono text-slate-400">
        Đang khởi tạo mô hình 3D...
      </div>
    ),
  }
);

const industryIcons: Record<
  IndustryTemplateId,
  React.ComponentType<{ className?: string }>
> = {
  fashion: ShoppingBag,
  travel: Globe2,
  realestate: Building2,
  beauty: Wand2,
  logo: Sparkles,
  tech: Cpu,
};

export function Animation3DStudio() {
  const {
    setAnimationPreset,
    is3DEnabled,
    toggle3D,
    selectedEffects,
    addEffectToQuote,
    removeEffectFromQuote,
    hasEffectInQuote,
  } = useScene3D();
  const { showToast } = useToast();

  const [selectedIndustryFilter, setSelectedIndustryFilter] =
    useState<string>("all");
  const [selectedTemplateId, setSelectedTemplateId] =
    useState<IndustryTemplateId>("fashion");
  const [selectedBtnId, setSelectedBtnId] = useState("crimson-3d");
  const [btnLabel, setBtnLabel] = useState("Thêm vào giỏ hàng");
  const [particleDensity, setParticleDensity] = useState<
    "low" | "medium" | "high"
  >("medium");

  const activeTemplate =
    EFFECTS_CATALOG.find((t) => t.id === selectedTemplateId) ||
    EFFECTS_CATALOG[0];
  const activeButton =
    BUTTON_STYLES.find((b) => b.id === selectedBtnId) || BUTTON_STYLES[0];

  const filteredTemplates =
    selectedIndustryFilter === "all"
      ? EFFECTS_CATALOG
      : EFFECTS_CATALOG.filter((t) => t.id === selectedIndustryFilter);

  const handleSelectTemplate = (tpl: EffectCatalogItem) => {
    setSelectedTemplateId(tpl.id);
    setSelectedBtnId(tpl.defaultButtonId);
    setBtnLabel(tpl.defaultBtnLabel);
    setAnimationPreset(tpl.bgPreset);
    if (!is3DEnabled) toggle3D(true);
  };

  const handleToggleQuoteEffect = (
    tpl: EffectCatalogItem,
    customBtnId?: string,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    const alreadyAdded = hasEffectInQuote(tpl.id);
    if (alreadyAdded && !customBtnId) {
      removeEffectFromQuote(tpl.id);
      showToast(
        "Đã gỡ khỏi đề xuất báo giá",
        `Mẫu "${tpl.title}" đã được xóa khỏi trang Báo giá.`
      );
      return;
    }

    const chosenBtn =
      BUTTON_STYLES.find((b) => b.id === (customBtnId || tpl.defaultButtonId)) ||
      BUTTON_STYLES[0];

    addEffectToQuote({
      id: tpl.id,
      title: tpl.title,
      industry: tpl.industry,
      price: tpl.price,
      extraDays: tpl.extraDays,
      extraWeeks: tpl.extraWeeks,
      buttonStyleId: chosenBtn.id,
      buttonStyleName: chosenBtn.name,
      particleDensity,
    });

    showToast(
      alreadyAdded
        ? "Đã cập nhật cấu hình hiệu ứng!"
        : "Đã thêm vào đề xuất báo giá!",
      `"${tpl.title}" + nút "${chosenBtn.name}" (${tpl.priceLabel}) đã sẵn sàng trong trang Báo giá.`
    );
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeButton.codeSnippet);
      showToast(
        "Đã sao chép mã CSS / Tailwind!",
        `Style "${activeButton.name}" đã được copy vào clipboard.`
      );
    } catch {
      showToast("Không thể copy", "Vui lòng copy thủ công từ khung bên dưới.");
    }
  };

  const totalEffectsPrice = selectedEffects.reduce((acc, e) => acc + e.price, 0);

  return (
    <section className="relative z-10 pt-28 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
          KHO LƯU TRỮ ANIMATION 3D &amp; COMPONENT THEO NGÀNH HÀNG
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Kho mẫu 3D tích hợp Website khách hàng &amp; Phối Button tương thích
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Chọn mẫu 3D theo ngành hàng (Thời trang, Du lịch, Bất động sản, Mỹ
          phẩm, Logo, AI), phối nút bấm ưng ý rồi bấm{" "}
          <strong className="text-slate-900">
            &ldquo;Thêm vào đề xuất báo giá&rdquo;
          </strong>{" "}
          — hệ thống sẽ tự động đưa vào trang <strong>Báo giá</strong> kèm chi
          phí và thời gian triển khai.
        </p>
      </div>

      {/* Live Interactive 3D & UI Sandbox */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-12 border border-brandRed/25">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-brandRed uppercase font-semibold">
                SANDBOX XEM TRƯỚC • {activeTemplate.industry}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                {is3DEnabled ? "WebGL 3D sắc nét" : "Giả lập 3D mượt mắt"}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {activeTemplate.title}
              <span className="ml-2 font-mono text-sm font-bold text-brandRed">
                ({activeTemplate.priceLabel} • {activeTemplate.extraDays})
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-500">Hạt:</span>
            {(["low", "medium", "high"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setParticleDensity(d)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-all ${
                  particleDensity === d
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {d === "low" ? "Ít" : d === "medium" ? "Vừa" : "Dày"}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                handleToggleQuoteEffect(activeTemplate, activeButton.id)
              }
              className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ml-1 transition-all ${
                hasEffectInQuote(activeTemplate.id)
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                  : "btn-glow text-white"
              }`}
            >
              {hasEffectInQuote(activeTemplate.id) ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Cập nhật trong Báo giá</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm vào báo giá</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Real-time 3D Object + Particle Canvas */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative">
              <LazyIndustry3DCanvas
                templateId={activeTemplate.id}
                particleDensity={particleDensity}
              />
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[11px] font-mono text-slate-700 shadow-sm">
                Rê chuột lên khung hình để xoay 3D tương tác
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeTemplate.compatibleComponents.map((comp) => (
                <span
                  key={comp}
                  className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs text-slate-700 font-medium"
                >
                  + {comp}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Compatible Image Effect Card + Paired Button Tester */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              key={activeTemplate.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-red-50/50 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-brandRed bg-red-50 border border-brandRed/20 px-2.5 py-0.5 rounded-full">
                  HIỆU ỨNG THẺ ẢNH: {activeTemplate.imageEffectName}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {activeTemplate.imageCardTitle}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeTemplate.imageCardMeta}
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      "Tương tác thành công!",
                      `Đã test mẫu "${activeTemplate.title}" kèm nút "${activeButton.name}".`
                    )
                  }
                  className={`${activeButton.className} inline-flex items-center gap-2 text-xs sm:text-sm`}
                >
                  <span>{btnLabel || "Khám phá ngay"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <label className="block text-[11px] font-mono text-slate-500 uppercase mb-1">
                  Tùy chỉnh chữ trên Button
                </label>
                <input
                  type="text"
                  value={btnLabel}
                  onChange={(e) => setBtnLabel(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[11px] text-slate-500 uppercase">
                    Class Button đang phối: {activeButton.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brandRed hover:underline"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </button>
                </div>
                <code className="block font-mono text-[11px] text-slate-700 break-all bg-white p-2.5 rounded-xl border border-slate-200">
                  {activeButton.codeSnippet}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Filter Pills */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center">
            <Layers className="w-5 h-5 text-brandRed" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Bộ sưu tập 3D &amp; Hiệu ứng theo Ngành hàng
            </h2>
            <p className="text-xs text-slate-500">
              Bấm thẻ để xem thử, hoặc bấm &ldquo;Thêm vào báo giá&rdquo; để tự
              động đề xuất khi tính chi phí
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedIndustryFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedIndustryFilter === "all"
                ? "bg-brandRed text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Tất cả
          </button>
          {EFFECTS_CATALOG.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedIndustryFilter(t.id);
                handleSelectTemplate(t);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedIndustryFilter === t.id
                  ? "bg-brandRed text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {t.industry}
            </button>
          ))}
        </div>
      </div>

      {/* Industry 3D Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {filteredTemplates.map((tpl) => {
          const Icon = industryIcons[tpl.id];
          const active = selectedTemplateId === tpl.id;
          const added = hasEffectInQuote(tpl.id);
          return (
            <div
              key={tpl.id}
              onClick={() => handleSelectTemplate(tpl)}
              className={`glass-card rounded-3xl p-6 text-left flex flex-col justify-between cursor-pointer transition-all ${
                active
                  ? "border-brandRed ring-2 ring-brandRed/20 bg-white"
                  : "hover:-translate-y-1"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] text-brandRed bg-red-50 border border-brandRed/20 px-2.5 py-1 rounded-full inline-flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tpl.industry}</span>
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-900">
                    {tpl.priceLabel}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                  {tpl.title}
                </h3>
                <p className="font-mono text-[10px] text-slate-400 mb-2">
                  {tpl.subtitle} • {tpl.extraDays}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {tpl.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  {active ? "Đang xem thử" : "Bấm xem 3D"}
                </span>

                <button
                  type="button"
                  onClick={(e) => handleToggleQuoteEffect(tpl, undefined, e)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                    added
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-red-50 hover:text-brandRed hover:border-red-200"
                      : "bg-slate-900 hover:bg-brandRed text-white"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã thêm vào báo giá</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Thêm vào báo giá</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Button Styles Library */}
      <div>
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
            <MousePointerClick className="w-5 h-5 text-slate-800" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Thư viện phối Button chuẩn chuyển đổi
            </h2>
            <p className="text-xs text-slate-500">
              Chọn mẫu nút bấm để phối hợp cùng mô hình 3D phía trên
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUTTON_STYLES.map((style) => {
            const active = selectedBtnId === style.id;
            return (
              <div
                key={style.id}
                onClick={() => setSelectedBtnId(style.id)}
                className={`glass-card rounded-3xl p-6 cursor-pointer flex flex-col justify-between transition-all ${
                  active ? "border-brandRed ring-2 ring-brandRed/20" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {style.name}
                    </h3>
                    {active && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-brandRed border border-brandRed/25">
                        Đang chọn
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mb-6">{style.desc}</p>
                </div>

                <div className="pt-2 flex justify-center">
                  <span className={`${style.className} text-xs`}>
                    {btnLabel || "Khám phá ngay"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky Floating Quote Proposal Bar when effects are selected */}
      {selectedEffects.length > 0 && (
        <div className="fixed bottom-5 right-4 sm:right-6 z-40 max-w-md w-[calc(100%-2rem)] sm:w-auto">
          <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-brandCrimson uppercase font-semibold">
                {selectedEffects.length} hiệu ứng đã thêm vào báo giá
              </div>
              <div className="text-xs text-slate-300 truncate mt-0.5">
                Tạm cộng: <strong className="text-white">+{totalEffectsPrice} Tr</strong>{" "}
                ({selectedEffects.map((e) => e.industry).join(", ")})
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                title="Gỡ mẫu cuối"
                onClick={() =>
                  removeEffectFromQuote(
                    selectedEffects[selectedEffects.length - 1].id
                  )
                }
                className="p-2 rounded-xl bg-white/10 hover:bg-red-600 text-slate-300 hover:text-white transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <Link
                href="/bao-gia"
                className="btn-glow px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Xem Báo giá</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
