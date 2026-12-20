import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import { WebServiceClient } from "@/components/WebServiceClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dịch vụ Thiết kế Web Nhanh 24h–48h Giá Rẻ & Web Doanh Nghiệp",
  description:
    "Làm Web nhanh giá rẻ 24h–48h chỉ từ 2.9 triệu, tốc độ tải dưới 1 giây, chuẩn SEO Google & Mobile. Thiết kế Website Doanh nghiệp, E-Commerce và Web 3D cao cấp tại DEMITECH.",
};

export default async function DichVuWebPage() {
  const settings = await getSiteSettings();
  return <WebServiceClient expressPrice={settings.expressPrice} />;
}

