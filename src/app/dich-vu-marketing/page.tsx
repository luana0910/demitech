import type { Metadata } from "next";
import { MarketingServiceClient } from "@/components/MarketingServiceClient";

export const metadata: Metadata = {
  title: "Dịch vụ Marketing Tổng thể, Quảng cáo Đa kênh & SEO AI Search",
  description:
    "Dịch vụ Marketing trọn gói tại DEMITECH: Chạy quảng cáo Google/Facebook/TikTok, SEO tổng thể & AI Search (GEO), AI Chatbot chốt đơn 24/7 giúp tăng 280% ROAS và giảm 42% CPA.",
};

export default function DichVuMarketingPage() {
  return <MarketingServiceClient />;
}

