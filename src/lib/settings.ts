import { prisma } from "./prisma";

export interface SiteSettingsData {
  id: number;
  heroBadge: string;
  heroTitle: string;
  heroDesc: string;
  expressPrice: string;
  hotline: string;
  email: string;
  enable3D: boolean;
  showBadge: boolean;
  showCopilot: boolean;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  id: 1,
  heroBadge: "LÀM WEB NHANH GIÁ RẺ 24H–48H • DỊCH VỤ MARKETING TRỌN GÓI",
  heroTitle:
    "Làm Web siêu tốc 24h–48h giá tiết kiệm — Bứt phá doanh thu Marketing thực chiến",
  heroDesc:
    "Giải pháp toàn diện cho Shop, Startup và Doanh nghiệp: Bàn giao Website chuẩn đẹp, chuẩn SEO chỉ trong 24h–48h với chi phí tối ưu, kết hợp dịch vụ Marketing đa kênh & AI tự động chốt đơn.",
  expressPrice: "24h – 48h • Từ 2.9 Tr",
  hotline: "0909 686 888",
  email: "hello@demitech.vn",
  enable3D: true,
  showBadge: true,
  showCopilot: true,
};

export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 1 },
    });
    if (!settings) return DEFAULT_SITE_SETTINGS;
    return settings;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

