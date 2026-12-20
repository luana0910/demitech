"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Gauge,
  HelpCircle,
  Layers,
  Lock,
  Megaphone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import type { SiteSettingsData } from "@/lib/settings";
import { useScene3D } from "./Scene3DContext";
import { useToast } from "./ToastContext";

const hudStages = [
  { id: "stage-hero", idx: 0, label: "Tổng quan" },
  { id: "stage-d", idx: 1, label: "D — Design" },
  { id: "stage-e", idx: 2, label: "E — Web 24h–48h" },
  { id: "stage-m", idx: 3, label: "M — Marketing" },
  { id: "stage-i", idx: 4, label: "I — AI & Tự động" },
  { id: "stage-tech", idx: 5, label: "Giải pháp TECH" },
];

type TierKey = "express" | "sme" | "growth" | "enterprise";

const processSteps = [
  {
    title: "Khảo sát mục tiêu & Chọn giao diện",
    desc: "Chuyên viên lắng nghe ngành hàng, đối tượng khách mua và ngân sách. Gửi mẫu giao diện + hiệu ứng 3D phù hợp để duyệt ngay trong ngày.",
    time: "2–4 giờ",
  },
  {
    title: "Thiết kế UI/UX chuẩn chuyển đổi",
    desc: "Bố cục rõ ràng, tối ưu hành vi mua hàng trên điện thoại, phối màu đúng nhận diện thương hiệu và gắn sẵn vị trí CTA chốt đơn.",
    time: "6–16 giờ",
  },
  {
    title: "Lập trình tốc độ cao & Gắn đo lường",
    desc: "Code sạch chuẩn Next.js SSR/SSG, tối ưu Core Web Vitals dưới 1s, cấu hình SEO Schema, SSL bảo mật, Pixel Google/Meta/TikTok & AI Chatbot.",
    time: "12–24 giờ",
  },
  {
    title: "Bàn giao, Hướng dẫn & Vận hành Ads",
    desc: "Bàn giao toàn quyền quản trị CMS dễ dùng, bảo hành kỹ thuật trọn đời và kích hoạt chiến dịch Marketing kéo khách hàng thực tế.",
    time: "24h–48h",
  },
];

const techStandards = [
  {
    icon: Gauge,
    title: "Core Web Vitals 95–99/100",
    desc: "Tối ưu LCP, CLS, lazy-load WebGL & font display swap giúp tải trang dưới 1 giây trên mạng 4G.",
  },
  {
    icon: Search,
    title: "Chuẩn SEO & AI Search (GEO)",
    desc: "Cấu trúc HTML5 ngữ nghĩa, Meta/OpenGraph động, Sitemap & JSON-LD Article để Google, ChatGPT đề xuất.",
  },
  {
    icon: Lock,
    title: "Bảo mật SSL & API An toàn",
    desc: "Mã hóa HTTPS, xác thực phiên HMAC-SHA256, chống dò mật khẩu Admin và sao lưu dữ liệu định kỳ.",
  },
  {
    icon: Cpu,
    title: "3D Sắc nét & Giả lập 3D",
    desc: "2 chế độ đều đẹp mắt: WebGL 3D rõ nét hoặc sân khấu giả lập 3D CSS chiều sâu, mượt mà trên mọi thiết bị.",
  },
];

const quickFaqs = [
  {
    q: "Gói Web nhanh 24h–48h giá từ 2.9 Tr đã gồm những gì?",
    a: "Bao gồm giao diện chuẩn Mobile & SEO, hosting tốc độ cao, chứng chỉ SSL bảo mật, gắn nút Zalo/Hotline, Form khách hàng lưu CRM và Pixel đo lường quảng cáo cơ bản.",
  },
  {
    q: "Thiết bị yếu hoặc tắt 3D thì giao diện có bị đơn điệu không?",
    a: "Không. Khi tắt WebGL 3D, hệ thống tự chuyển sang chế độ giả lập 3D bằng CSS (chữ khối 3D nổi, sàn lưới phối cảnh, vòng quỹ đạo và kính nổi tương tác theo chuột) — nhẹ nhưng vẫn cực kỳ đẹp mắt.",
  },
  {
    q: "Tôi có thể chọn sẵn hiệu ứng 3D rồi đưa vào bảng báo giá không?",
    a: "Có. Bạn hãy vào mục Kho 3D, bấm 'Thêm vào đề xuất báo giá' ở bất kỳ mẫu hiệu ứng ngành hàng nào (Thời trang, Du lịch, BĐS, Mỹ phẩm, Logo, AI), hệ thống sẽ tự cộng vào trang Báo giá.",
  },
  {
    q: "Chi phí chạy quảng cáo Marketing đã gồm tiền trả Google/Facebook chưa?",
    a: "DEMITECH minh bạch 100%: Ngân sách quảng cáo khách hàng nạp trực tiếp vào tài khoản Google/Meta/TikTok; phí dịch vụ của DEMITECH chỉ là phí thiết lập, sáng tạo nội dung và tối ưu chuyển đổi.",
  },
];

export function HomeClient({ settings }: { settings: SiteSettingsData }) {
  const { currentStage, setCurrentStage, openAIWithPrompt } = useScene3D();
  const { showToast } = useToast();

  const progressTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeTier, setActiveTier] = useState<TierKey>("express");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [needs, setNeeds] = useState<string[]>(["Web Nhanh 24h–48h"]);
  const [submitting, setSubmitting] = useState(false);

  // Butter-smooth 60fps scroll tracking (no React re-render on every scroll pixel!)
  useEffect(() => {
    let rafId = 0;

    const updateProgressDom = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0;
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgressDom);
      }
    };

    updateProgressDom();
    window.addEventListener("scroll", onScroll, { passive: true });

    // IntersectionObserver for zero-jank stage detection
    const stageSections = Array.from(
      document.querySelectorAll("#home-scrollytelling section[data-stage]")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              !bestEntry ||
              entry.intersectionRatio > bestEntry.intersectionRatio
            ) {
              bestEntry = entry;
            }
          }
        });
        if (bestEntry) {
          const target = (bestEntry as IntersectionObserverEntry).target;
          const idx = parseInt(target.getAttribute("data-stage") || "0", 10);
          setCurrentStage(idx);
        }
      },
      {
        rootMargin: "-20% 0px -30% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    stageSections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [setCurrentStage]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleNeed = (val: string) => {
    setNeeds((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const handleQuickConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);

    const summary = needs.length ? needs.join(", ") : "Tư vấn tổng thể";
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          need: summary,
          source: "Trang chủ",
        }),
      });
      if (!res.ok) throw new Error("Failed");

      showToast(
        "Đã đặt lịch tư vấn thành công!",
        `DEMITECH đã ghi nhận nhu cầu (${summary}) và đồng bộ vào hệ thống.`
      );
      setName("");
      setPhone("");
      setNeeds(["Web Nhanh 24h–48h"]);
    } catch {
      showToast(
        "Lỗi gửi thông tin",
        "Vui lòng thử lại hoặc liên hệ Hotline trực tiếp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="home-scrollytelling" className="relative z-10">
      {/* Top Ultra-thin GPU-accelerated Scroll Progress Bar */}
      <div className="fixed top-16 left-0 right-0 h-[2px] z-40 pointer-events-none bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-brandRed via-brandCrimson to-slate-900 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Right-Side Vertical Scroll Progress & Quick-Jump HUD */}
      <aside
        id="scroll-hud"
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3"
      >
        <div className="glass-card rounded-2xl p-2.5 flex flex-col gap-2 border border-slate-200">
          {hudStages.map((s) => {
            const active = currentStage === s.idx;
            return (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className="group flex items-center justify-end gap-2.5 px-2 py-1 rounded-lg transition-all text-right"
              >
                <span
                  className={`font-mono text-[10px] tracking-wider transition-colors ${
                    active
                      ? "text-slate-900 font-bold"
                      : "text-slate-500 group-hover:text-slate-900"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`rounded-full transition-all ${
                    active
                      ? "w-2.5 h-2.5 bg-brandRed ring-4 ring-brandRed/20"
                      : "w-2 h-2 bg-slate-300 group-hover:bg-brandRed"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <div className="font-mono text-[10px] text-slate-600 bg-white/90 px-2.5 py-1 rounded-full border border-slate-200 shadow-sm">
          SCROLL{" "}
          <span ref={progressTextRef} className="text-brandRed font-bold">
            00%
          </span>
        </div>
      </aside>

      {/* HERO SECTION */}
      <section
        id="stage-hero"
        data-stage="0"
        className="min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
      >
        <div className="flex justify-center">
          {settings.showBadge && (
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-brandRed/30 text-xs font-mono tracking-wider text-slate-800 uppercase">
              <span className="w-2 h-2 rounded-full bg-brandRed animate-ping" />
              <span>{settings.heroBadge}</span>
            </div>
          )}
        </div>

        {/* Spacer allowing 3D DEMITECH typography to shine in center viewport */}
        <div className="my-auto py-24 sm:py-32 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-4">
            {settings.heroTitle}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {settings.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/dich-vu-web"
              className="btn-glow w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Xem gói Web 24h–48h giá rẻ</span>
            </Link>
            <Link
              href="/dich-vu-marketing"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full glass-card hover:bg-white border border-slate-200 text-sm font-semibold text-slate-800 flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4 text-brandRed" />
              <span>Dịch vụ Marketing trọn gói</span>
            </Link>
            <Link
              href="/kho-3d"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-900 hover:bg-brandRed text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <Layers className="w-4 h-4" />
              <span>Kho 3D &amp; Button</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col items-center gap-1.5 text-slate-500">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
              Cuộn chuột để giải mã DEMITECH
            </span>
            <div className="w-5 h-8 rounded-full border border-slate-300 flex justify-center p-1 bg-white/60">
              <div className="w-1 h-2 bg-brandRed rounded-full animate-bounce" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* CHẶNG D: DESIGN & CHUẨN CHUYỂN ĐỔI */}
      <section
        id="stage-d"
        data-stage="1"
        className="min-h-screen flex items-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-7" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border-l-4 border-l-brandRed relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold tracking-widest text-brandRed bg-red-50 px-3 py-1 rounded-full border border-brandRed/25">
                  DESIGN &amp; CHUẨN CHUYỂN ĐỔI
                </span>
                <span className="font-display font-bold text-3xl text-brandRed/35">
                  D
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-snug">
                Giao diện sang trọng, tối ưu hành vi mua hàng
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Kho giao diện chuyên biệt cho từng ngành nghề kết hợp thiết kế
                UI/UX chuẩn chuyển đổi, hiển thị sắc nét trên mọi thiết bị di
                động giúp khách hàng tin tưởng và chốt đơn ngay trong{" "}
                <strong className="text-slate-900">3 giây đầu</strong>.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200">
                  <div className="font-mono text-lg font-bold text-brandRed">
                    +68%
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Tỷ lệ khách ở lại trang
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200">
                  <div className="font-mono text-lg font-bold text-slate-900">
                    100%
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Tương thích Mobile &amp; PC
                  </div>
                </div>
              </div>

              <Link
                href="/dich-vu-web"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brandRed hover:text-slate-900 transition-colors group"
              >
                <span>Xem chi tiết từng hạng mục theo mức giá</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHẶNG E: EXPRESS WEB 24H-48H */}
      <section
        id="stage-e"
        data-stage="2"
        className="min-h-screen flex items-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border-l-4 border-l-slate-900 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold tracking-widest text-slate-800 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                  EXPRESS WEB 24H–48H
                </span>
                <span className="font-display font-bold text-3xl text-slate-300">
                  E
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-snug">
                Làm Web nhanh giá rẻ 24h–48h &amp; Tốc độ tải dưới 1 giây
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Quy trình triển khai tinh gọn giúp bàn giao website hoàn chỉnh
                chỉ sau <strong className="text-slate-900">24h–48h</strong>{" "}
                với chi phí tiết kiệm nhất thị trường, kèm đầy đủ tên miền, SSL
                bảo mật, chuẩn SEO và công cụ quản trị dễ dùng.
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">
                    Thời gian bàn giao gói Express
                  </div>
                  <div className="font-display text-2xl font-bold text-brandRed mt-0.5">
                    {settings.expressPrice}
                  </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-brandRed/25 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-brandRed" />
                </div>
              </div>

              <Link
                href="/bao-gia"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-brandRed transition-colors group"
              >
                <span>Tự chọn gói &amp; tính báo giá ngay</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          <div className="hidden lg:block lg:col-span-7 order-1 lg:order-2" />
        </div>
      </section>

      {/* CHẶNG M: DỊCH VỤ MARKETING & AI */}
      <section
        id="stage-m"
        data-stage="3"
        className="min-h-screen flex items-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-7" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border-l-4 border-l-brandRed relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold tracking-widest text-brandRed bg-red-50 px-3 py-1 rounded-full border border-brandRed/25">
                  DỊCH VỤ MARKETING &amp; AI
                </span>
                <span className="font-display font-bold text-3xl text-brandRed/35">
                  M
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-snug">
                Dịch vụ Marketing tổng thể — Ra đơn thật, tối ưu chi phí
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Không chỉ làm Web đẹp, DEMITECH trực tiếp vận hành chiến dịch
                Marketing kéo khách hàng tiềm năng mỗi ngày:
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 mb-6">
                <li className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <Target className="w-4 h-4 text-brandRed shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">
                      Quảng cáo đa kênh (Ads):
                    </strong>{" "}
                    Google Ads, Facebook Ads, TikTok Ads tối ưu bằng AI giúp
                    giảm chi phí trên mỗi đơn hàng.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <Search className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">
                      SEO Tổng thể &amp; AI Search:
                    </strong>{" "}
                    Đưa từ khóa website lên Top Google bền vững và được
                    ChatGPT/Gemini đề xuất.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <Megaphone className="w-4 h-4 text-brandRed shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">
                      Chăm sóc Fanpage, Content &amp; Video:
                    </strong>{" "}
                    Xây dựng nội dung bán hàng chuyên nghiệp đồng bộ nhận diện
                    thương hiệu.
                  </span>
                </li>
              </ul>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-red-50 rounded-2xl p-3.5 border border-brandRed/25">
                  <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    +280%
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    ROAS trung bình
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200">
                  <div className="font-display text-xl sm:text-2xl font-bold text-brandRed">
                    -42%
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Chi phí quảng cáo CPA
                  </div>
                </div>
              </div>

              <Link
                href="/dich-vu-marketing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brandRed hover:text-slate-900 transition-colors group"
              >
                <span>Khám phá chi tiết &amp; bảng giá Marketing</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHẶNG I: INNOVATION & TỰ ĐỘNG HÓA AI */}
      <section
        id="stage-i"
        data-stage="4"
        className="min-h-screen flex items-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="w-full">
          <div className="text-center max-w-xl mx-auto mb-12 lg:mb-48">
            <span className="font-mono text-xs font-semibold tracking-widest text-brandRed bg-red-50 px-3.5 py-1.5 rounded-full border border-brandRed/25 inline-block mb-3">
              INNOVATION &amp; TỰ ĐỘNG HÓA AI
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
              Trợ lý AI chốt đơn 24/7 &amp; Tự động hóa vận hành
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 glass-card rounded-3xl p-6 border-t-2 border-t-brandRed">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center mb-4">
                <Bot className="w-5 h-5 text-brandRed" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                AI Chatbot Tư Vấn &amp; Chốt Đơn 24/7
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Tích hợp ngay lên Website, Zalo OA và Fanpage. Tự động trả lời
                giá, tư vấn sản phẩm và xin số điện thoại khách hàng kể cả lúc 2
                giờ sáng.
              </p>
              <div className="font-mono text-xs text-brandRed">
                &bull; Phản hồi trong 2 giây • Tăng 3.2x tỷ lệ chốt đơn
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-4" />

            <div className="lg:col-span-4 glass-card rounded-3xl p-6 border-t-2 border-t-slate-900">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
                <Workflow className="w-5 h-5 text-slate-900" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Đồng Bộ Lead &amp; Chăm Sóc Khách Tự Động
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Khách để lại thông tin trên Web lập tức báo về Zalo/CRM của chủ
                shop và tự động gửi tin nhắn chăm sóc, nhắc lịch hẹn chuyên
                nghiệp.
              </p>
              <div className="font-mono text-xs text-slate-600">
                &bull; Không bỏ sót khách hàng • Tiết kiệm 65% chi phí nhân sự
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CỤM TECH: DỊCH VỤ, QUY TRÌNH, TIÊU CHUẨN CÔNG NGHỆ & FAQ */}
      <section
        id="stage-tech"
        data-stage="5"
        className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto cv-auto"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs font-semibold tracking-widest text-brandRed bg-red-50 px-4 py-1.5 rounded-full border border-brandRed/25 inline-block mb-4">
            DỊCH VỤ WEB &amp; MARKETING TRỌN GÓI
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Giải pháp phù hợp cho{" "}
            <span className="text-gradient-brand">
              mọi ngân sách &amp; quy mô
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Từ gói làm Web nhanh giá rẻ 24h–48h cho cá nhân/shop mới khởi nghiệp
            đến hệ thống Web &amp; Marketing tổng thể cho doanh nghiệp lớn.
          </p>
        </div>

        {/* Interactive Business Scale & Needs Matrix */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-16 border border-brandRed/25">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {[
              { key: "express" as TierKey, label: "Web Nhanh 24h–48h (Giá rẻ)" },
              { key: "sme" as TierKey, label: "Doanh nghiệp & SME" },
              { key: "growth" as TierKey, label: "E-Commerce & Bán lẻ" },
              {
                key: "enterprise" as TierKey,
                label: "Tập đoàn & Web 3D Độc bản",
              },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTier(t.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTier === t.key
                    ? "bg-gradient-to-r from-brandRed to-red-700 text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTier === "express" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs text-brandRed font-bold">
                  GÓI SIÊU TỐC // BÀN GIAO TRONG 24H–48H
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Làm Web Nhanh Giá Rẻ 24h–48h — Sẵn Sàng Chạy Quảng Cáo Ngay
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Giải pháp tối ưu chi phí cho chủ Shop, Spa, Bất động sản, Dịch
                  vụ và Startup cần có ngay Website hoặc Landing Page bán hàng
                  chuyên nghiệp trong 1–2 ngày để chạy Google/Facebook/TikTok
                  Ads.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-3 py-1 rounded-lg bg-red-50 text-brandRed border border-brandRed/25">
                    Bàn giao 24h–48h
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-white">
                    {settings.expressPrice}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                    Tặng SSL + Chuẩn SEO Mobile
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Thời gian hoàn thiện
                  </span>
                  <span className="font-mono text-xs font-bold text-brandRed">
                    24 Giờ – 48 Giờ
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Hỗ trợ Marketing
                  </span>
                  <span className="font-mono text-xs text-slate-800">
                    Gắn sẵn Pixel Ads, Zalo, Form chốt đơn
                  </span>
                </div>
                <Link
                  href="/dich-vu-web"
                  className="w-full btn-glow py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>Xem chi tiết bàn giao từng mức giá</span>
                </Link>
              </div>
            </div>
          )}

          {activeTier === "sme" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs text-brandRed">
                  GÓI DOANH NGHIỆP // 2–3 TUẦN TRIỂN KHAI
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Website Doanh Nghiệp Độc Bản + Dịch Vụ Marketing Ra Lead
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thiết kế giao diện riêng theo bộ nhận diện thương hiệu, chuẩn
                  SEO Google kết hợp gói chạy quảng cáo &amp; chăm sóc
                  Fanpage/Content hàng tháng giúp doanh nghiệp có nguồn khách
                  hàng đều đặn.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-3 py-1 rounded-lg bg-red-50 text-brandRed border border-brandRed/25">
                    UI/UX Thiết Kế Riêng
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-white">
                    AI Chatbot Web + Zalo
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                    Quảng cáo Google &amp; Meta Ads
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Mục tiêu trọng tâm
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-900">
                    Xây uy tín • Tăng trưởng khách đều
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Bảo hành &amp; Hỗ trợ
                  </span>
                  <span className="font-mono text-xs text-slate-700">
                    Bảo hành kỹ thuật trọn đời
                  </span>
                </div>
                <button
                  onClick={() =>
                    openAIWithPrompt(
                      "Tôi là doanh nghiệp SME, cần tư vấn gói Web Doanh nghiệp + Dịch vụ Marketing trọn gói"
                    )
                  }
                  className="w-full btn-glow py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Tư vấn lộ trình Web + Marketing SME</span>
                </button>
              </div>
            </div>
          )}

          {activeTier === "growth" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs text-brandRed">
                  GÓI BÁN HÀNG ĐA KÊNH // E-COMMERCE &amp; ADS
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Web Bán Hàng Chuyển Đổi Cao + Quảng Cáo &amp; SEO Tổng Thể
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Dành cho thương hiệu bán lẻ, thẩm mỹ, giáo dục và chuỗi dịch
                  vụ: Giỏ hàng thanh toán 1 chạm, kết nối vận chuyển, đồng bộ dữ
                  liệu đơn hàng thực tế về Google/Meta/TikTok Ads để tối ưu ROAS.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-3 py-1 rounded-lg bg-red-50 text-brandRed border border-brandRed/25">
                    Checkout Dưới 1 Giây
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-white">
                    Performance Ads &amp; SEO
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                    Tự Động Hóa Chăm Sóc Lại
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Hiệu quả kỳ vọng
                  </span>
                  <span className="font-mono text-xs font-bold text-brandRed">
                    +280% ROAS • -42% CPA
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">Tích hợp sẵn</span>
                  <span className="font-mono text-xs text-slate-800">
                    Thanh toán online, Kho vận, CRM
                  </span>
                </div>
                <button
                  onClick={() =>
                    openAIWithPrompt(
                      "Tôi kinh doanh bán lẻ / E-Commerce, muốn làm web bán hàng và chạy quảng cáo tối ưu đơn"
                    )
                  }
                  className="w-full btn-glow py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Phân tích phễu bán hàng E-Commerce</span>
                </button>
              </div>
            </div>
          )}

          {activeTier === "enterprise" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs text-slate-700">
                  GÓI CAO CẤP // ENTERPRISE &amp; WEB 3D
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Nền Tảng Web 3D Độc Bản + Phòng Marketing &amp; AI Thuê Ngoài
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thiết kế riêng cho tập đoàn, bất động sản, tài chính và B2B:
                  Trải nghiệm thương hiệu 3D WebGL đẳng cấp quốc tế, kết hợp hệ
                  thống AI nội bộ và đội ngũ Marketing đồng hành toàn diện.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-3 py-1 rounded-lg bg-red-50 text-brandRed border border-brandRed/25">
                    3D WebGL / Spatial UI
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-white">
                    Private AI &amp; CRM
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                    Bàn giao Source Code
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Tiêu chuẩn kỹ thuật
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-900">
                    SLA 99.99% • Bảo mật NDA
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <span className="text-xs text-slate-500">
                    Sở hữu công nghệ
                  </span>
                  <span className="font-mono text-xs text-slate-700">
                    Toàn quyền sở hữu mã nguồn &amp; dữ liệu
                  </span>
                </div>
                <button
                  onClick={() =>
                    openAIWithPrompt(
                      "Tôi đại diện Doanh nghiệp lớn / B2B, cần kiến trúc Web 3D cao cấp và dịch vụ Marketing tổng thể"
                    )
                  }
                  className="w-full btn-glow py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Đề xuất kiến trúc Enterprise</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Technical Standards & Commitments */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
              TIÊU CHUẨN CÔNG NGHỆ DEMITECH
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
              Mọi Website bàn giao đều đạt chuẩn kỹ thuật hiện đại
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techStandards.map((std) => {
              const Icon = std.icon;
              return (
                <div key={std.title} className="glass-card rounded-3xl p-6">
                  <div className="w-10 h-10 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-brandRed" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {std.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {std.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Clear Implementation Process */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 mb-16 border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
                QUY TRÌNH TRIỂN KHAI RÕ RÀNG
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Từ ý tưởng đến Website sẵn sàng chạy quảng cáo
              </h2>
            </div>
            <Link
              href="/kho-3d"
              className="text-xs font-semibold text-brandRed hover:underline inline-flex items-center gap-1"
            >
              <span>Chọn trước hiệu ứng 3D mẫu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.title}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-brandRed bg-red-50 border border-brandRed/20 px-2.5 py-0.5 rounded-full inline-block mb-3">
                    {step.time}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Featured Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card rounded-3xl overflow-hidden flex flex-col group">
            <div className="h-48 bg-gradient-to-br from-red-50 via-white to-slate-100 p-5 relative overflow-hidden border-b border-slate-200">
              <div className="w-full h-full rounded-xl bg-white border border-slate-200 p-3.5 shadow-md group-hover:scale-[1.03] transition-transform duration-500">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-2 h-2 rounded-full bg-brandRed" />
                  <span className="w-2 h-2 rounded-full bg-slate-300" />
                  <span className="w-2 h-2 rounded-full bg-slate-800" />
                  <span className="ml-auto font-mono text-[9px] text-brandRed">
                    vanguard-fintech.vn
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 h-14 rounded-lg bg-gradient-to-r from-red-100 to-slate-100 p-2">
                    <div className="w-16 h-2 bg-slate-800 rounded mb-1.5" />
                    <div className="w-24 h-1.5 bg-slate-400 rounded" />
                  </div>
                  <div className="h-14 rounded-lg bg-slate-50 border border-slate-200 p-2 flex flex-col justify-end">
                    <div className="font-mono text-xs font-bold text-brandRed">
                      +310%
                    </div>
                    <div className="text-[8px] text-slate-500">Chuyển đổi</div>
                  </div>
                  <div className="col-span-3 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-around px-2">
                    <span className="w-8 h-1.5 bg-brandRed rounded" />
                    <span className="w-8 h-1.5 bg-slate-800 rounded" />
                    <span className="w-8 h-1.5 bg-slate-400 rounded" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-brandRed">
                  COMBO WEB + MARKETING
                </span>
                <span className="font-mono text-xs font-bold text-brandRed bg-red-50 border border-brandRed/25 px-2.5 py-0.5 rounded-full">
                  +310% Chuyển đổi
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Vanguard Capital Portal
              </h3>
              <p className="text-slate-600 text-sm mb-5 flex-1">
                Tái cấu trúc nền tảng giao dịch tài chính tốc độ 0.6s kết hợp
                quảng cáo Google &amp; Meta tối ưu tệp khách hàng chất lượng
                cao.
              </p>
              <Link
                href="/du-an"
                className="text-xs font-semibold text-slate-900 hover:text-brandRed inline-flex items-center gap-1.5"
              >
                <span>Xem phân tích chi tiết</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden flex flex-col group">
            <div className="h-48 bg-gradient-to-br from-slate-100 via-white to-red-50 p-5 relative overflow-hidden border-b border-slate-200">
              <div className="w-full h-full rounded-xl bg-white border border-slate-200 p-3.5 shadow-md group-hover:scale-[1.03] transition-transform duration-500">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-2 h-2 rounded-full bg-brandRed" />
                  <span className="w-2 h-2 rounded-full bg-slate-300" />
                  <span className="w-2 h-2 rounded-full bg-slate-800" />
                  <span className="ml-auto font-mono text-[9px] text-slate-700">
                    lumina-lux.com
                  </span>
                </div>
                <div className="flex gap-2.5 h-24">
                  <div className="w-1/2 rounded-lg bg-gradient-to-b from-red-50 to-white p-2.5 flex flex-col justify-between border border-brandRed/25">
                    <span className="font-mono text-[9px] text-slate-900 font-bold">
                      ROAS 6.8x
                    </span>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-brandRed" />
                    </div>
                  </div>
                  <div className="w-1/2 flex flex-col gap-2">
                    <div className="flex-1 rounded-lg bg-slate-50 border border-slate-200 p-2">
                      <div className="font-mono text-xs font-bold text-brandRed">
                        4.8% CR
                      </div>
                      <div className="text-[8px] text-slate-500">
                        Tỷ lệ chốt đơn
                      </div>
                    </div>
                    <div className="flex-1 rounded-lg bg-slate-50 border border-slate-200 p-2">
                      <div className="font-mono text-xs font-bold text-slate-900">
                        -42% CPA
                      </div>
                      <div className="text-[8px] text-slate-500">
                        Chi phí quảng cáo
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-slate-700">
                  E-COMMERCE &amp; ADS
                </span>
                <span className="font-mono text-xs font-bold text-brandRed bg-red-50 px-2.5 py-0.5 rounded-full">
                  ROAS 6.8x
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Lumina Luxury Commerce
              </h3>
              <p className="text-slate-600 text-sm mb-5 flex-1">
                Xây dựng Website bán hàng tốc độ cao kết hợp chiến dịch quảng
                cáo đa kênh, tăng 4 lần tỷ lệ chốt đơn trên di động.
              </p>
              <Link
                href="/du-an"
                className="text-xs font-semibold text-slate-900 hover:text-brandRed inline-flex items-center gap-1.5"
              >
                <span>Xem phân tích chi tiết</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden flex flex-col group">
            <div className="h-48 bg-gradient-to-br from-red-50 via-white to-slate-100 p-5 relative overflow-hidden border-b border-slate-200">
              <div className="w-full h-full rounded-xl bg-white border border-slate-200 p-3.5 shadow-md group-hover:scale-[1.03] transition-transform duration-500">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-2 h-2 rounded-full bg-brandRed" />
                  <span className="w-2 h-2 rounded-full bg-slate-300" />
                  <span className="w-2 h-2 rounded-full bg-slate-800" />
                  <span className="ml-auto font-mono text-[9px] text-brandRed">
                    nova-medtech.vn
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg">
                    <span className="text-[10px] text-slate-600">
                      Traffic SEO Tự Nhiên
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-900">
                      +420%
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg">
                    <span className="text-[10px] text-slate-600">
                      AI Chatbot Đặt Lịch
                    </span>
                    <span className="font-mono text-xs font-bold text-brandRed">
                      1,850/tháng
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="w-11/12 h-full bg-gradient-to-r from-slate-800 to-brandRed" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-brandRed">
                  WEB NHANH + SEO &amp; CHATBOT
                </span>
                <span className="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  +420% Traffic
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Nova MedTech System
              </h3>
              <p className="text-slate-600 text-sm mb-5 flex-1">
                Triển khai website chuẩn SEO phủ 1,200+ từ khóa ngành thẩm mỹ,
                tích hợp AI Chatbot tư vấn &amp; đặt lịch tự động 24/7.
              </p>
              <Link
                href="/du-an"
                className="text-xs font-semibold text-slate-900 hover:text-brandRed inline-flex items-center gap-1.5"
              >
                <span>Xem phân tích chi tiết</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Technology & Partner Strip */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-16">
          <div className="text-center font-mono text-xs tracking-widest text-slate-500 uppercase mb-6">
            Đối tác quảng cáo &amp; Hạ tầng công nghệ DEMITECH
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center text-center">
            {[
              "Google Partner",
              "Meta Business",
              "TikTok Ads",
              "Next.js Cloud",
              "Three.js 3D",
              "OpenAI & Gemini",
            ].map((partner) => (
              <div
                key={partner}
                className="py-3 px-4 rounded-2xl bg-slate-50 border border-slate-200 font-display font-bold text-slate-700 hover:text-brandRed hover:border-brandRed/40 transition-all"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        {/* Quick FAQ */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-brandRed" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Câu hỏi thường gặp
              </h2>
              <p className="text-xs text-slate-500">
                Giải đáp nhanh những thắc mắc phổ biến trước khi bắt đầu dự án
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickFaqs.map((item) => (
              <div
                key={item.q}
                className="glass-card rounded-2xl p-5 border border-slate-200"
              >
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 mb-2 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-brandRed shrink-0 mt-1" />
                  <span>{item.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick 30-Second Consultation Form */}
        <div
          id="quick-consult-box"
          className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden border border-brandRed/30"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs text-brandRed uppercase tracking-widest block mb-2">
                TƯ VẤN &amp; BÁO GIÁ NHANH // 30S
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mb-4">
                Cần làm Web gấp 24h–48h hoặc chạy Marketing ra đơn ngay?
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Để lại thông tin trong 30 giây. Chuyên viên DEMITECH sẽ gửi ngay
                bộ mẫu giao diện phù hợp ngành nghề của bạn và tư vấn phương án
                Marketing tiết kiệm chi phí nhất.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brandRed" /> Bàn giao
                  Web 24h–48h
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brandRed" /> Tư vấn
                  Marketing miễn phí
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleQuickConsult}
                className="bg-white border border-slate-200 shadow-lg rounded-2xl p-6 space-y-4"
              >
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">
                    Họ và tên / Shop / Công ty *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="VD: Nguyễn Minh Anh — Shop / Công ty"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandRed transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="VD: 0909 888 999"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandRed transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">
                    Nhu cầu ưu tiên (Chọn 1 hoặc nhiều)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: "Web Nhanh 24h–48h", label: "Web 24h–48h" },
                      { val: "Dịch vụ Marketing", label: "Dịch vụ Marketing" },
                      { val: "Combo Web + Marketing", label: "Combo Trọn gói" },
                    ].map((opt) => {
                      const checked = needs.includes(opt.val);
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => toggleNeed(opt.val)}
                          className={`text-center py-2.5 px-2 rounded-xl border text-xs font-medium transition-all ${
                            checked
                              ? "border-brandRed bg-red-50 text-brandRed font-semibold"
                              : "border-slate-200 bg-slate-50 text-slate-600"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-glow py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? "Đang gửi..."
                      : "Đặt lịch tư vấn & Nhận báo giá ngay"}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
