"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Bot,
  Check,
  Megaphone,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

type MarketingTab = "ads" | "seo" | "chatbot" | "creative";

const marketingPackages = [
  {
    name: "Gói Khởi Động",
    tag: "SHOP MỚI & LANDING PAGE",
    price: "6 Tr / tháng",
    adSpendNote: "Phù hợp ngân sách Ads 10 – 30 Tr/tháng",
    highlighted: false,
    deliverables: [
      "Setup & tối ưu 1 kênh quảng cáo chính (Google hoặc Facebook/TikTok)",
      "Cài đặt Pixel, GA4 & đo lường chuyển đổi Form/Zalo/Gọi điện",
      "Thiết kế 6 banner / creative quảng cáo A/B Testing mỗi tháng",
      "Báo cáo chỉ số (CPC, CPL, số Lead) hàng tuần qua Zalo/Sheet",
      "Tối ưu từ khóa phủ định & tệp đối tượng giảm lãng phí ngân sách",
    ],
  },
  {
    name: "Gói Tăng Trưởng",
    tag: "PHỔ BIẾN NHẤT • ĐA KÊNH",
    price: "12 Tr / tháng",
    adSpendNote: "Phù hợp ngân sách Ads 30 – 100 Tr/tháng",
    highlighted: true,
    deliverables: [
      "Triển khai đa kênh đồng bộ: Google Ads + Meta Ads (hoặc TikTok Ads)",
      "Triển khai SEO cơ bản: 6 bài viết chuẩn SEO + tối ưu On-page kỹ thuật",
      "Thiết kế 12–15 ấn phẩm ảnh & 4 video ngắn (Reels/TikTok) mỗi tháng",
      "Cài đặt AI Chatbot kịch bản chốt đơn cơ bản trên Website/Fanpage",
      "Họp rà soát KPI, ROAS & đề xuất scale ngân sách mỗi 2 tuần",
    ],
  },
  {
    name: "Gói Phòng Marketing Thuê Ngoài",
    tag: "DOANH NGHIỆP & E-COMMERCE",
    price: "22 Tr / tháng",
    adSpendNote: "Tiết kiệm ~60% so với tự tuyển team 4 nhân sự",
    highlighted: false,
    deliverables: [
      "Vận hành full-funnel Google + Meta + TikTok + Retargeting tự động",
      "SEO Tổng thể & AI Search (GEO): 12–16 bài chuyên sâu + Schema/Backlink",
      "Sản xuất 20–30 bài/thiết kế Fanpage + 8–12 video ngắn bán hàng/tháng",
      "Tích hợp AI Chatbot đa kênh (Web + Messenger + Zalo OA) báo Lead CRM",
      "Dashboard báo cáo doanh thu thực tế, ROAS & CPA cập nhật real-time",
    ],
  },
];

const weeklyWorkflow = [
  {
    phase: "Tuần 1 — Audit & Setup",
    desc: "Phân tích đối thủ, chân dung khách hàng, chuẩn hóa Website/Landing Page, gắn Pixel/CAPI và duyệt thông điệp bán hàng.",
  },
  {
    phase: "Tuần 2 — Test A/B Nội dung",
    desc: "Chạy thử nhiều góc nội dung (giá, lợi ích, review, video ngắn) và nhóm đối tượng để tìm ra mẫu quảng cáo ra Lead rẻ nhất.",
  },
  {
    phase: "Tuần 3 — Tối ưu CPA & Phễu",
    desc: "Tắt nhóm kém hiệu quả, loại trừ từ khóa rác, tinh chỉnh kịch bản AI Chatbot & trang đích nhằm tăng tỷ lệ chốt đơn.",
  },
  {
    phase: "Tuần 4 — Scale & Báo cáo",
    desc: "Nhân bản các chiến dịch đạt ROAS mục tiêu, báo cáo minh bạch số tiền/số khách/doanh thu và lên kế hoạch tháng tiếp theo.",
  },
];

export function MarketingServiceClient() {
  const [activeTab, setActiveTab] = useState<MarketingTab>("ads");
  const [budget, setBudget] = useState(30);
  const [cr, setCr] = useState(2.0);

  const baselineLeads = Math.round(((budget * 1000000) / 400000) * (cr / 2.0));
  const aiLeads = Math.round(baselineLeads * 2.74);
  const cpaVnd = Math.round((budget * 1000) / Math.max(1, aiLeads));
  const roas = (4.8 + cr * 0.5).toFixed(1);
  const projectedRevenue = Math.round(budget * parseFloat(roas));

  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-3.5 py-1.5 rounded-full inline-block mb-4">
          DỊCH VỤ MARKETING TỔNG THỂ &amp; AI GROWTH
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Dịch vụ Marketing trọn gói &amp; Tự động hóa bằng AI
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          DEMITECH trực tiếp triển khai toàn diện từ chiến lược quảng cáo đa
          kênh, SEO lên Top Google &amp; AI Search, chăm sóc Fanpage/Content đến
          AI Chatbot chốt đơn 24/7 — báo cáo minh bạch theo số đơn hàng thực tế.
        </p>
      </div>

      {/* 4-Tab Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
        {[
          {
            key: "ads" as MarketingTab,
            label: "Quảng cáo đa kênh (Ads)",
            icon: Target,
          },
          {
            key: "seo" as MarketingTab,
            label: "SEO Tổng thể & AI Search",
            icon: Search,
          },
          {
            key: "chatbot" as MarketingTab,
            label: "AI Chatbot & Automation",
            icon: Bot,
          },
          {
            key: "creative" as MarketingTab,
            label: "Fanpage, Content & Video",
            icon: Megaphone,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all text-left flex items-center gap-2.5 ${
                isActive
                  ? "bg-gradient-to-r from-brandRed to-red-700 text-white shadow-lg"
                  : "glass-card text-slate-700 hover:text-slate-900"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === "ads" && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 mb-14 border border-brandRed/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
                  PERFORMANCE ADS &amp; AI TARGETING
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-3">
                  Chạy Quảng cáo Google, Facebook, TikTok tối ưu đơn hàng thực tế
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Không chạy quảng cáo theo cảm tính. Mọi chiến dịch được gắn
                  tracking GA4, Meta Pixel &amp; Conversion API để thuật toán AI
                  tự tìm đúng khách hàng có khả năng mua cao nhất.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                {[
                  "Nghiên cứu từ khóa & phủ định click tặc",
                  "Thiết kế ảnh/video test A/B liên tục",
                  "Retargeting bám đuổi khách đã xem Web",
                  "Báo cáo trực tiếp từ tài khoản chính chủ",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200"
                  >
                    <Check className="w-4 h-4 text-brandRed shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-red-50/70 border border-brandRed/20">
                  <div className="font-mono text-xl font-bold text-brandRed">
                    +280%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    ROAS trung bình chiến dịch
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="font-mono text-xl font-bold text-slate-900">
                    -42%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Giảm chi phí quảng cáo (CPA)
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-red-50/70 border border-brandRed/20">
                  <div className="font-mono text-xl font-bold text-brandRed">
                    Minh bạch
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Tài khoản thuộc về khách hàng
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
                <div className="font-mono text-xs text-slate-500 mb-2">
                  KÊNH TRIỂN KHAI QUẢNG CÁO CHỦ LỰC
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      Google Search &amp; Shopping
                    </span>
                    <span className="font-mono text-[11px] text-brandRed font-bold">
                      Nhu cầu cao
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Đón đúng khách đang gõ tìm mua dịch vụ/sản phẩm ngay lập tức.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      Facebook &amp; Instagram Ads
                    </span>
                    <span className="font-mono text-[11px] text-slate-800 font-bold">
                      Tin nhắn / Lead
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Tạo nhu cầu bằng hình ảnh đẹp, chạy tin nhắn &amp; chuyển đổi
                    về Web.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      TikTok Ads &amp; Video
                    </span>
                    <span className="font-mono text-[11px] text-brandRed font-bold">
                      Tiếp cận lớn
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Phủ thương hiệu nhanh, chi phí CPM rẻ và chuyển đổi qua
                    Landing Page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "seo" && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 mb-14 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
                  SEO TỔNG THỂ &amp; AI SEARCH (GEO)
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-3">
                  Đưa Website lên Top Google bền vững &amp; Được AI (ChatGPT,
                  Gemini) đề xuất
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Xây dựng tài sản số bền vững giúp bạn giảm dần sự phụ thuộc vào
                  quảng cáo trả phí thông qua cấu trúc bài viết dài chuyên sâu,
                  Entity &amp; Schema JSON-LD chuẩn công nghệ.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: "Audit Kỹ thuật & Core Web Vitals",
                    desc: "Tối ưu tốc độ, Sitemap, Robots, Canonical và sửa lỗi lập chỉ mục.",
                  },
                  {
                    title: "Nghiên cứu cụm chủ đề (Topic Cluster)",
                    desc: "Phủ trọn hành trình tìm kiếm từ thông tin đến so sánh và mua hàng.",
                  },
                  {
                    title: "Tối ưu AI Search (ChatGPT & Gemini)",
                    desc: "Viết nội dung giàu dữ liệu, bảng so sánh & FAQ để AI dễ trích dẫn.",
                  },
                  {
                    title: "Theo dõi thứ hạng & Traffic tự nhiên",
                    desc: "Báo cáo Google Search Console minh bạch theo tuần/tháng.",
                  },
                ].map((box) => (
                  <div
                    key={box.title}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
                  >
                    <div className="font-semibold text-slate-900 text-sm mb-1">
                      {box.title}
                    </div>
                    <p className="text-xs text-slate-600">{box.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-slate-500">
                    TĂNG TRƯỞNG TRAFFIC TỰ NHIÊN
                  </span>
                  <span className="font-mono text-xs text-brandRed bg-red-50 border border-brandRed/25 px-2.5 py-1 rounded-full font-bold">
                    +420% / 6 tháng
                  </span>
                </div>
                <div className="h-40 flex items-end gap-3 pt-6 px-2 border-b border-slate-200">
                  {[
                    { label: "T1", h: "22%", cls: "bg-slate-200" },
                    { label: "T2", h: "36%", cls: "bg-slate-300" },
                    { label: "T3", h: "54%", cls: "bg-slate-400" },
                    { label: "T4", h: "72%", cls: "bg-slate-700" },
                    { label: "T5", h: "88%", cls: "bg-brandRed/80" },
                    {
                      label: "T6",
                      h: "100%",
                      cls: "bg-gradient-to-t from-brandRed to-brandCrimson",
                    },
                  ].map((b) => (
                    <div
                      key={b.label}
                      className={`flex-1 ${b.cls} rounded-t-lg relative`}
                      style={{ height: b.h }}
                    >
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-slate-500">
                        {b.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-600 pt-1">
                  <span>
                    Vị trí từ khóa:{" "}
                    <strong className="text-slate-900">Top 1–3 Google</strong>
                  </span>
                  <span>
                    Chi phí/Lead:{" "}
                    <strong className="text-brandRed">Giảm 58%</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "chatbot" && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 mb-14 border border-brandRed/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
                  AI CHATBOT &amp; TỰ ĐỘNG HÓA CHỐT ĐƠN
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-3">
                  Trợ lý AI Sales trực Website, Fanpage &amp; Zalo 24/7
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Không bỏ lỡ khách hàng nhắn tin buổi tối hoặc cuối tuần. AI
                  Chatbot được nạp sẵn bảng giá, thông tin sản phẩm và kịch bản
                  xử lý từ chối để tư vấn tự nhiên và xin SĐT tự động.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: "Tích hợp đa kênh đồng bộ",
                    desc: "Kết nối trực tiếp Website, Facebook Messenger và Zalo OA.",
                  },
                  {
                    title: "Báo Lead nóng về điện thoại",
                    desc: "Đẩy thông tin SĐT & nhu cầu tức thì về Zalo/Sheet/Admin CRM.",
                  },
                  {
                    title: "Huấn luyện theo dữ liệu riêng",
                    desc: "Trả lời đúng giá, chính sách bảo hành & FAQ của từng shop.",
                  },
                  {
                    title: "Chăm sóc lại tự động",
                    desc: "Nhắc lịch hẹn, gửi mã ưu đãi cho khách chưa chốt đơn.",
                  },
                ].map((box) => (
                  <div
                    key={box.title}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
                  >
                    <div className="font-semibold text-slate-900 text-sm mb-1">
                      {box.title}
                    </div>
                    <p className="text-xs text-slate-600">{box.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-2.5 text-center">
                <div className="font-mono text-xs text-slate-500 mb-3">
                  PHỄU CHỐT ĐƠN TỰ ĐỘNG 24/7
                </div>
                <div className="w-full py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                  100,000 Lượt tiếp cận quảng cáo &amp; SEO
                </div>
                <div className="w-4/5 mx-auto py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                  18,000 Khách truy cập Website DEMITECH
                </div>
                <div className="w-3/5 mx-auto py-2.5 rounded-xl bg-red-50 border border-brandRed/25 text-xs font-semibold text-brandRed">
                  1,890 Hội thoại AI Chatbot tư vấn
                </div>
                <div className="w-2/5 mx-auto py-2.5 rounded-xl bg-gradient-to-r from-brandRed to-red-700 text-xs font-bold text-white shadow-lg">
                  540 Đơn hàng chốt thành công
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "creative" && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 mb-14 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
                  CHĂM SÓC FANPAGE, CONTENT &amp; VIDEO NGẮN
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-3">
                  Phòng Marketing thuê ngoài — Xây dựng thương hiệu &amp; Nội
                  dung bán hàng
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Tiết kiệm ~60% chi phí so với tự tuyển Content, Designer,
                  Editor &amp; Ads in-house. DEMITECH lo trọn gói từ lên ý
                  tưởng, viết kịch bản, thiết kế hình ảnh đến dựng video ngắn
                  chuẩn xu hướng.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="font-mono text-xl font-bold text-slate-900">
                    20–30
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Bài viết &amp; Thiết kế chuẩn brand/tháng
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-red-50/70 border border-brandRed/20">
                  <div className="font-mono text-xl font-bold text-brandRed">
                    8–15
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Video ngắn TikTok / Reels / Shorts
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="font-mono text-xl font-bold text-slate-900">
                    -60%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Tiết kiệm chi phí nhân sự Marketing
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
                <div className="font-mono text-xs text-slate-500 mb-2">
                  QUY TRÌNH SẢN XUẤT NỘI DUNG
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-slate-800">
                    Lên Content Calendar &amp; Kịch bản chốt đơn
                  </span>
                  <span className="font-mono text-[11px] text-slate-700 font-semibold">
                    ĐẦU THÁNG
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-slate-800">
                    Thiết kế Banner, Carousel &amp; Dựng Video Ads
                  </span>
                  <span className="font-mono text-[11px] text-brandRed font-semibold">
                    ĐỀU ĐẶN
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-slate-800">
                    Đăng tải giờ vàng &amp; Tối ưu tương tác
                  </span>
                  <span className="font-mono text-[11px] text-slate-700 font-semibold">
                    HÀNG TUẦN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3 Transparent Marketing Packages */}
      <div className="mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs text-brandRed uppercase tracking-widest flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>BẢNG GIÁ DỊCH VỤ MARKETING MINH BẠCH</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              3 Gói vận hành Marketing thực chiến
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-md flex items-start gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Phí dịch vụ bên dưới là <strong>phí quản lý &amp; sáng tạo nội dung</strong>.
              Ngân sách chạy quảng cáo trả trực tiếp cho Google / Meta / TikTok.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {marketingPackages.map((pkg) => (
            <div
              key={pkg.name}
              className={`glass-card rounded-3xl p-6 sm:p-7 flex flex-col ${
                pkg.highlighted
                  ? "border-brandRed/60 ring-2 ring-brandRed/15 bg-gradient-to-b from-red-50/50 to-white"
                  : ""
              }`}
            >
              <span className="font-mono text-[11px] text-brandRed font-bold mb-2">
                {pkg.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {pkg.name}
              </h3>
              <div className="font-display text-3xl font-bold text-brandRed mt-2">
                {pkg.price}
              </div>
              <div className="text-xs text-slate-500 mt-1 mb-5">
                {pkg.adSpendNote}
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 mb-7 flex-1">
                {pkg.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-brandRed shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/bao-gia"
                className={`w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-center transition-all ${
                  pkg.highlighted
                    ? "btn-glow text-white"
                    : "bg-slate-900 hover:bg-brandRed text-white"
                }`}
              >
                Chọn gói &amp; Nhận kế hoạch &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Execution Process */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-14 border border-slate-200">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-brandRed" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Quy trình vận hành &amp; báo cáo 4 tuần
            </h2>
            <p className="text-xs text-slate-500">
              Rõ ràng từng đầu việc, cập nhật hiệu quả hàng tuần
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {weeklyWorkflow.map((w) => (
            <div
              key={w.phase}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
            >
              <div className="font-display text-sm font-bold text-brandRed mb-1.5">
                {w.phase}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive AI Marketing ROI Simulator */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-brandRed/25 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs text-brandRed uppercase tracking-widest">
              CÔNG CỤ MÔ PHỎNG HIỆU QUẢ MARKETING
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Ước tính số lượng khách hàng &amp; doanh thu khi chạy Marketing
              cùng DEMITECH
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 self-start">
            Dữ liệu từ 150+ chiến dịch thực tế
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-medium text-slate-700">
                  Ngân sách Marketing hàng tháng
                </label>
                <span className="font-mono text-base sm:text-lg font-bold text-brandRed">
                  {budget} Triệu VNĐ
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={300}
                step={5}
                value={budget}
                onChange={(e) => setBudget(parseFloat(e.target.value))}
                className="w-full accent-red-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400 mt-1">
                <span>10 Tr</span>
                <span>150 Tr</span>
                <span>300 Tr</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-medium text-slate-700">
                  Tỷ lệ chuyển đổi hiện tại (CR%)
                </label>
                <span className="font-mono text-base sm:text-lg font-bold text-slate-900">
                  {cr.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0.8}
                max={5.0}
                step={0.2}
                value={cr}
                onChange={(e) => setCr(parseFloat(e.target.value))}
                className="w-full accent-red-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400 mt-1">
                <span>0.8% (Thấp)</span>
                <span>2.5% (Trung bình)</span>
                <span>5.0% (Tốt)</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              * Hệ thống tính toán dựa trên hiệu quả thực tế khi kết hợp{" "}
              <strong className="text-slate-700">
                Website tốc độ cao + Quảng cáo tối ưu AI + AI Chatbot chốt đơn
                24/7
              </strong>
              .
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="text-xs text-slate-500 mb-1">
                  Khách hỏi mua / tháng
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {aiLeads.toLocaleString("vi-VN")}
                </div>
                <div className="font-mono text-[11px] text-brandRed mt-1">
                  +174% vs hiện tại ({baselineLeads.toLocaleString("vi-VN")})
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-red-50/70 border border-brandRed/25 shadow-sm">
                <div className="text-xs text-slate-600 mb-1">
                  Mức giảm chi phí CPA
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-brandRed">
                  -42%
                </div>
                <div className="font-mono text-[11px] text-slate-600 mt-1">
                  ~{cpaVnd}k / Lead chất lượng
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="text-xs text-slate-500 mb-1">ROAS mục tiêu</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-gradient-growth">
                  {roas}x
                </div>
                <div className="font-mono text-[11px] text-slate-500 mt-1">
                  Tối ưu tự động 24/7
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-r from-red-50 via-white to-slate-50 border border-brandRed/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-600">
                  Doanh thu tăng trưởng dự kiến hàng tháng
                </div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-0.5">
                  {projectedRevenue.toLocaleString("vi-VN")} Triệu VNĐ
                </div>
              </div>
              <Link
                href="/bao-gia"
                className="btn-glow px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white shrink-0 text-center"
              >
                Nhận báo giá triển khai &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
