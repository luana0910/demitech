"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useScene3D } from "./Scene3DContext";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/dich-vu-web", label: "Thiết kế Web" },
  { href: "/dich-vu-marketing", label: "Marketing" },
  { href: "/du-an", label: "Dự án" },
  { href: "/kho-3d", label: "Kho 3D", highlight: true },
  { href: "/blog", label: "Blog" },
  { href: "/bao-gia", label: "Báo giá", isQuote: true },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { is3DEnabled, toggle3D, selectedEffects } = useScene3D();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleConsultClick = () => {
    if (pathname === "/") {
      const el = document.getElementById("quick-consult-box");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#quick-consult-box");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 p-1.5 shadow-sm group-hover:border-brandRed/50 group-hover:scale-105 transition-all flex items-center justify-center">
            <BrandLogo idSuffix="nav" />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-wider text-slate-900 block leading-none">
              DEMI<span className="text-brandRed">TECH</span>
            </span>
            <span className="font-mono text-[9px] tracking-[0.16em] text-slate-500 uppercase block mt-0.5">
              Web 24h–48h &amp; Marketing
            </span>
          </div>
        </Link>

        {/* Clean Single-Row Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/80">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap relative ${
                  isActive
                    ? "bg-brandRed text-white shadow-sm"
                    : item.highlight
                    ? "text-brandRed hover:bg-red-50 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
                }`}
              >
                {item.highlight && <Sparkles className="w-3 h-3" />}
                <span>{item.label}</span>
                {item.isQuote && selectedEffects.length > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold font-mono ${
                      isActive
                        ? "bg-white text-brandRed"
                        : "bg-brandRed text-white"
                    }`}
                  >
                    {selectedEffects.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggle3D()}
            title={
              is3DEnabled
                ? "Đang bật 3D WebGL sắc nét. Bấm để chuyển sang chế độ Giả lập 3D mượt mắt."
                : "Đang bật chế độ Giả lập 3D (không dùng WebGL). Bấm để bật 3D WebGL."
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono font-semibold transition-all ${
              is3DEnabled
                ? "bg-red-50 hover:bg-red-100 border-brandRed/30 text-brandRed"
                : "bg-slate-900 hover:bg-slate-800 border-slate-900 text-white"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                is3DEnabled ? "bg-brandRed animate-pulse" : "bg-emerald-400"
              }`}
            />
            <span className="hidden sm:inline">
              {is3DEnabled ? "3D: BẬT" : "3D: TẮT"}
            </span>
            <span className="sm:hidden">3D</span>
          </button>

          <button
            onClick={handleConsultClick}
            className="btn-glow px-4 py-2 rounded-full text-xs font-semibold text-white flex items-center gap-1"
          >
            <span>Nhận tư vấn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-1.5 shadow-xl">
          {[
            { href: "/", label: "Trang chủ Scrollytelling" },
            {
              href: "/dich-vu-web",
              label: "Dịch vụ Web (Nhanh 24h–48h & Doanh nghiệp)",
            },
            { href: "/dich-vu-marketing", label: "Dịch vụ Marketing & AI Growth" },
            { href: "/du-an", label: "Dự án Thực chiến" },
            { href: "/kho-3d", label: "Kho Animation 3D & Phối Button" },
            { href: "/blog", label: "Blog & Kiến thức Chuẩn SEO" },
            { href: "/ve-chung-toi", label: "Về DEMITECH" },
            {
              href: "/bao-gia",
              label:
                selectedEffects.length > 0
                  ? `Báo giá & Dự toán (${selectedEffects.length} hiệu ứng 3D)`
                  : "Báo giá Web 24h–48h & Dự toán",
            },
          ].map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-brandRed text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
