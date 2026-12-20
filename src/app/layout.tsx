import type { Metadata } from "next";
import { Space_Grotesk, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/settings";
import { Scene3DProvider } from "@/components/Scene3DContext";
import { ClientAsyncLayers } from "@/components/ClientAsyncLayers";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ToastProvider } from "@/components/ToastContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "DEMITECH — Thiết Kế Web Nhanh 24h–48h & Dịch Vụ Marketing Trọn Gói",
    template: "%s | DEMITECH",
  },
  description:
    "Giải pháp toàn diện cho Shop, Startup và Doanh nghiệp: Làm Web nhanh giá rẻ 24h–48h chuẩn SEO chỉ từ 2.9 triệu, kết hợp dịch vụ Marketing đa kênh & AI Chatbot chốt đơn 24/7.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "DEMITECH",
    title: "DEMITECH — Thiết Kế Web Nhanh 24h–48h & Dịch Vụ Marketing Trọn Gói",
    description:
      "Làm Web nhanh giá rẻ 24h–48h & Dịch vụ Marketing thực chiến, SEO tổng thể, AI Chatbot 24/7.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable} font-sans antialiased bg-slate-50 text-slate-900 selection:bg-brandRed selection:text-white`}
      >
        <ToastProvider>
          <Scene3DProvider initialEnable3D={settings.enable3D}>
            <Preloader />
            <Navbar />
            {children}
            <Footer settings={settings} />
            <ClientAsyncLayers showCopilot={settings.showCopilot} />
          </Scene3DProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
