import type { Metadata } from "next";
import { EstimatorClient } from "@/components/EstimatorClient";

export const metadata: Metadata = {
  title: "Báo Giá Làm Web Nhanh 24h–48h & Dự Toán Marketing",
  description:
    "Công cụ tự dự toán chi phí làm Web nhanh 24h–48h, Web Doanh nghiệp, Quảng cáo đa kênh, SEO & AI Chatbot tại DEMITECH.",
};

export default function BaoGiaPage() {
  return <EstimatorClient />;
}

