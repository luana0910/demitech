import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding DEMITECH database...");

  // 1. SiteSettings (id = 1)
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      heroBadge: "LÀM WEB NHANH GIÁ RẺ 24H–48H • DỊCH VỤ MARKETING TRỌN GÓI",
      heroTitle: "Làm Web siêu tốc 24h–48h giá tiết kiệm — Bứt phá doanh thu Marketing thực chiến",
      heroDesc:
        "Giải pháp toàn diện cho Shop, Startup và Doanh nghiệp: Bàn giao Website chuẩn đẹp, chuẩn SEO chỉ trong 24h–48h với chi phí tối ưu, kết hợp dịch vụ Marketing đa kênh & AI tự động chốt đơn.",
      expressPrice: "24h – 48h • Từ 2.9 Tr",
      hotline: "0909 686 888",
      email: "hello@demitech.vn",
      enable3D: true,
      showBadge: true,
      showCopilot: true,
    },
  });

  // 2. Sample Leads (matching demitech-demo.html)
  const existingLeads = await prisma.lead.count();
  if (existingLeads === 0) {
    await prisma.lead.createMany({
      data: [
        {
          name: "Trần Quốc Bảo — Nội Thất Bảo Gia",
          phone: "0905 112 334",
          need: "Web Nhanh 24h–48h + Google Ads",
          source: "Trang chủ",
          status: "Mới",
        },
        {
          name: "Lê Thanh Thảo — Thảo Spa & Clinic",
          phone: "0935 889 221",
          need: "Combo Web + Marketing + AI Chatbot",
          source: "Bảng dự toán",
          budget: "12.9 – 14.8 Tr",
          status: "Đã gọi Zalo",
        },
        {
          name: "Công ty BĐS Hoàng Minh",
          phone: "0914 776 550",
          need: "Landing Page 48h + Quảng cáo Meta",
          source: "Trang chủ",
          status: "Chốt hợp đồng",
        },
      ],
    });
  }

  // 3. Sample SEO Blog Posts (matching demitech-demo.html)
  const posts = [
    {
      slug: "dich-vu-lam-web-nhanh-24h-48h-gia-re-tron-goi-chuan-seo-tai-demitech",
      title: "Dịch vụ làm web nhanh 24h-48h giá rẻ trọn gói chuẩn SEO tại DEMITECH",
      keyword: "làm web nhanh 24h-48h giá rẻ",
      category: "Thiết kế Web 24h–48h",
      metaDescription:
        "Cần làm web nhanh 24h-48h giá rẻ để chạy quảng cáo? DEMITECH thiết kế website trọn gói chỉ từ 2.9 triệu, chuẩn Mobile, chuẩn SEO và tích hợp AI chốt đơn 24/7.",
      body: `Dịch vụ làm web nhanh 24h-48h giá rẻ đang là giải pháp tối ưu nhất giúp các chủ shop, startup và doanh nghiệp nhanh chóng sở hữu kênh bán hàng chuyên nghiệp trên Internet mà không tốn quá nhiều chi phí ban đầu.

## 1. Bàn giao siêu tốc 24h–48h, sẵn sàng chạy quảng cáo
Website được tối ưu tốc độ tải dưới 1 giây, hiển thị sắc nét trên điện thoại và gắn sẵn Pixel Facebook, TikTok, Google Ads để bạn lên chiến dịch bán hàng ngay lập tức.

## 2. Chi phí tiết kiệm chỉ từ 2.9 Triệu
Tặng kèm chứng chỉ bảo mật SSL, hướng dẫn quản trị dễ dàng và bảo hành kỹ thuật trọn đời.

> Liên hệ DEMITECH ngay hôm nay để nhận bộ mẫu giao diện và tư vấn làm web nhanh 24h-48h giá rẻ miễn phí!`,
      seoScore: 95,
      status: "PUBLISHED",
      publishedDate: "30/11/2026",
    },
    {
      slug: "giai-phap-dich-vu-marketing-tong-the-ai-chatbot-giup-tang-280-roas",
      title: "Giải pháp Dịch vụ Marketing tổng thể & AI Chatbot giúp tăng 280% ROAS",
      keyword: "dịch vụ marketing tổng thể",
      category: "Dịch vụ Marketing",
      metaDescription:
        "Khám phá dịch vụ marketing tổng thể kết hợp AI Chatbot chốt đơn 24/7 tại DEMITECH giúp doanh nghiệp giảm 42% chi phí quảng cáo và bứt phá doanh thu.",
      body: `Dịch vụ marketing tổng thể tại DEMITECH kết hợp đồng bộ giữa Quảng cáo đa kênh (Google, Facebook, TikTok), SEO từ khóa bền vững và AI Chatbot trực page 24/7.

## 1. Tối ưu chi phí quảng cáo bằng dữ liệu thực tế
Giảm trung bình 42% chi phí trên mỗi khách hàng tiềm năng (CPA) nhờ theo dõi chuyển đổi chính xác từ website và tối ưu đấu thầu bằng AI.

## 2. AI Chatbot chốt đơn tự động 24/7
Tự động trả lời bảng giá, tư vấn sản phẩm và xin số điện thoại khách hàng ngay trên Website, Zalo OA và Messenger.

> Đặt lịch tư vấn 30 giây cùng DEMITECH để nhận bản kế hoạch Marketing thực chiến cho ngành hàng của bạn.`,
      seoScore: 92,
      status: "PUBLISHED",
      publishedDate: "28/11/2026",
    },
    {
      slug: "toi-uu-seo-va-ai-search-geo-dua-thuong-hieu-len-top-google-va-chatgpt",
      title: "Tối ưu SEO & AI Search (GEO): Đưa thương hiệu lên Top Google và ChatGPT",
      keyword: "tối ưu seo và ai search",
      category: "AI Marketing & SEO",
      metaDescription:
        "Hướng dẫn chiến lược tối ưu SEO và AI Search giúp website doanh nghiệp đứng Top tìm kiếm Google đồng thời được ChatGPT, Gemini đề xuất cho khách hàng.",
      body: `Xu hướng tìm kiếm đang dịch chuyển mạnh sang các trợ lý AI. Tối ưu SEO và AI Search (GEO) giúp doanh nghiệp đón đầu lượng khách hàng chất lượng cao hoàn toàn miễn phí.

## 1. Cấu trúc nội dung chuẩn ngữ nghĩa (Semantic SEO)
Xây dựng hệ thống bài viết chuyên sâu giải quyết đúng câu hỏi của khách hàng mục tiêu với thẻ H1-H3 rõ ràng và dữ liệu cấu trúc JSON-LD.

## 2. Được ChatGPT & Gemini trích dẫn tự nhiên
Chuẩn hóa thông tin thương hiệu, sản phẩm và đánh giá thực tế để các mô hình AI ưu tiên gợi ý doanh nghiệp của bạn khi người dùng đặt câu hỏi.`,
      seoScore: 89,
      status: "PUBLISHED",
      publishedDate: "25/11/2026",
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  console.log("DEMITECH database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

