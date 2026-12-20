import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { SiteSettingsData } from "@/lib/settings";

export function Footer({ settings }: { settings: SiteSettingsData }) {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
                <BrandLogo idSuffix="footer" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-slate-900">
                DEMI<span className="text-brandRed">TECH</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Đơn vị chuyên Thiết kế Web nhanh giá rẻ 24h–48h, Website Doanh
              nghiệp chuẩn SEO và Dịch vụ Marketing tổng thể thực chiến.
            </p>
            <div className="font-mono text-xs text-slate-500">
              Đà Nẵng • TP. Hồ Chí Minh • Hà Nội
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">
              Dịch vụ Web
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <Link
                  href="/dich-vu-web"
                  className="hover:text-brandRed transition-colors"
                >
                  Làm Web nhanh giá rẻ 24h–48h
                </Link>
              </li>
              <li>
                <Link
                  href="/dich-vu-web"
                  className="hover:text-brandRed transition-colors"
                >
                  Thiết kế Website Doanh nghiệp
                </Link>
              </li>
              <li>
                <Link
                  href="/kho-3d"
                  className="hover:text-brandRed transition-colors"
                >
                  Kho Animation 3D &amp; Button UI
                </Link>
              </li>
              <li>
                <Link
                  href="/ve-chung-toi"
                  className="hover:text-brandRed transition-colors"
                >
                  Về DEMITECH
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">
              Dịch vụ Marketing
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <Link
                  href="/dich-vu-marketing"
                  className="hover:text-brandRed transition-colors"
                >
                  Quảng cáo Google / Facebook / TikTok
                </Link>
              </li>
              <li>
                <Link
                  href="/dich-vu-marketing"
                  className="hover:text-brandRed transition-colors"
                >
                  Dịch vụ SEO Tổng thể &amp; AI Search
                </Link>
              </li>
              <li>
                <Link
                  href="/dich-vu-marketing"
                  className="hover:text-brandRed transition-colors"
                >
                  AI Chatbot chốt đơn tự động 24/7
                </Link>
              </li>
              <li>
                <Link
                  href="/bao-gia"
                  className="hover:text-slate-900 transition-colors"
                >
                  Bảng dự toán &amp; Báo giá chi tiết
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">
              Liên hệ trực tiếp
            </h4>
            <p className="text-xs text-slate-600 mb-3">
              Hotline Tư vấn Web 24h–48h &amp; Marketing:
            </p>
            <div className="font-mono text-base font-bold text-brandRed mb-2">
              {settings.hotline}
            </div>
            <div className="font-mono text-xs text-slate-600 mb-4">
              {settings.email}
            </div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-slate-700 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Quản trị hệ thống</span>
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 DEMITECH. Thiết kế Web nhanh 24h–48h &amp; Dịch vụ
            Marketing trọn gói.
          </div>
          <div className="font-mono">
            DEMITECH BRAND SYSTEM • PEARL WHITE &amp; CRIMSON
          </div>
        </div>
      </div>
    </footer>
  );
}
