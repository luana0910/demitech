import type { Metadata } from "next";
import { ShieldCheck, Sparkles, Wallet, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Về Chúng Tôi — DEMITECH",
  description:
    "Nơi Công nghệ Web giao thoa cùng Dịch vụ Marketing Thực chiến. Giải pháp Web nhanh 24h–48h và phòng Marketing thuê ngoài tại DEMITECH.",
};

export default function VeChungToiPage() {
  return (
    <section className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-slate-700 bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-full inline-block mb-4">
          VỀ CHÚNG TÔI — DEMITECH
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
          Nơi Công nghệ Web giao thoa cùng Dịch vụ Marketing Thực chiến
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          DEMITECH mang đến giải pháp đồng bộ từ khâu khởi tạo Website (từ gói
          siêu tốc 24h–48h giá tiết kiệm đến Web doanh nghiệp cao cấp) cho tới
          vận hành Marketing kéo khách hàng thực tế mỗi ngày.
        </p>
      </div>

      {/* 4 Core Values Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        <div className="glass-card rounded-3xl p-6">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center mb-4">
            <Zap className="w-5 h-5 text-brandRed" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
            Triển khai siêu tốc
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Bàn giao website hoàn chỉnh chỉ sau 24h–48h để doanh nghiệp kịp thời
            nắm bắt cơ hội kinh doanh.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
            <Wallet className="w-5 h-5 text-slate-900" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
            Chi phí tối ưu nhất
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Đa dạng gói dịch vụ phù hợp từ shop nhỏ, startup đến tập đoàn, cam
            kết minh bạch không phát sinh.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-brandRed/25 flex items-center justify-center mb-4">
            <Sparkles className="w-5 h-5 text-brandRed" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
            Thẩm mỹ &amp; Công nghệ AI
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Giao diện hiện đại chuẩn UI/UX kết hợp công nghệ AI Chatbot &amp; tự
            động hóa chốt đơn 24/7.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5 text-slate-900" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
            Đồng hành ra đơn
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Bảo hành kỹ thuật trọn đời và đồng hành vận hành Marketing tập trung
            vào doanh thu thực tế.
          </p>
        </div>
      </div>

      {/* Leadership Team */}
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
        Đội ngũ Lãnh đạo Chuyên môn
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brandRed to-red-800 flex items-center justify-center font-display font-bold text-2xl text-white shrink-0">
            TH
          </div>
          <div>
            <span className="font-mono text-[11px] text-brandRed font-semibold">
              CHIEF TECHNOLOGY OFFICER
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Trần Minh Hoàng
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              10+ năm kiến trúc hệ thống Web tốc độ cao, Web 3D &amp; Giải pháp
              Web nhanh 24h–48h.
            </p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center font-display font-bold text-2xl text-white shrink-0">
            NL
          </div>
          <div>
            <span className="font-mono text-[11px] text-slate-600 font-semibold">
              GROWTH DIRECTOR
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Nguyễn Khánh Linh
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Chuyên gia Performance Marketing, SEO &amp; Quảng cáo đa kênh cho
              150+ doanh nghiệp.
            </p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brandRed to-slate-900 flex items-center justify-center font-display font-bold text-2xl text-white shrink-0">
            ĐP
          </div>
          <div>
            <span className="font-mono text-[11px] text-brandRed font-semibold">
              CREATIVE &amp; UI/UX LEAD
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Đặng Hoàng Phúc
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Chuyên gia Design System &amp; Trải nghiệm người dùng chuyển đổi
              cao cho thương hiệu số.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
