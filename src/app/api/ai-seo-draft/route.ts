import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";

function buildFallbackSEODraft(
  keyword: string,
  category: string,
  lengthMode: "standard" | "long" | "pillar"
) {
  const kw = keyword.trim() || "làm web nhanh 24h-48h giá rẻ";
  const capKw = kw.charAt(0).toUpperCase() + kw.slice(1);

  const intro = `${capKw} đang là chủ đề được nhiều chủ shop, startup và doanh nghiệp SME quan tâm khi muốn mở rộng kênh bán hàng trực tuyến trong lĩnh vực ${category}. Một nền tảng chuẩn tốc độ, chuẩn SEO và có phễu chuyển đổi rõ ràng sẽ giúp bạn tiết kiệm đáng kể chi phí quảng cáo và tăng trưởng doanh thu bền vững.

## 1. Vì sao ${kw} ngày càng quan trọng đối với doanh nghiệp?
Trong bối cảnh hành vi người dùng chuyển mạnh sang tìm kiếm trên Google và các trợ lý AI (ChatGPT, Gemini), việc đầu tư đúng vào ${kw} mang lại 3 lợi thế cốt lõi:
- **Tốc độ tiếp cận thị trường nhanh:** Lên sóng website hoàn chỉnh chỉ trong 24h–48h để kịp chạy chiến dịch ra mắt sản phẩm hoặc khuyến mãi.
- **Tối ưu trải nghiệm & tỷ lệ chốt đơn:** Giao diện tương thích di động, tốc độ tải dưới 1 giây giúp giảm tỷ lệ thoát trang và tăng lượt liên hệ qua Zalo/Hotline.
- **Chuẩn hóa dữ liệu SEO & AI Search:** Cấu trúc thẻ Heading, Schema JSON-LD và nội dung chuyên sâu giúp Google lẫn AI dễ hiểu và ưu tiên đề xuất thương hiệu.`;

  const comparison = `
## 2. So sánh nhanh các gói triển khai phù hợp ngân sách
| Hạng mục | Gói Web Nhanh 24h–48h | Gói Doanh Nghiệp | Gói E-Commerce / 3D |
| --- | --- | --- | --- |
| Thời gian bàn giao | 24h – 48h | 2 – 3 tuần | 4 – 5 tuần |
| Thiết kế UI/UX | Mẫu chuẩn ngành | Figma độc quyền | Độc quyền + 3D WebGL |
| Chuẩn SEO & tốc độ | Core Web Vitals cao | Đầy đủ Schema + CMS | Tracking CAPI + AI |
| Chi phí tham khảo | Từ 2.9 Triệu | 15 – 35 Triệu | Từ 35 Triệu |`;

  const processSection = `
## 3. Quy trình 4 bước triển khai ${kw} chuẩn công nghệ tại DEMITECH
### Bước 1: Khảo sát ngành hàng & chọn giao diện
Đội ngũ chuyên viên phân tích sản phẩm, tệp khách hàng mục tiêu và đề xuất mẫu giao diện kèm hiệu ứng 3D phù hợp từ **Kho 3D DEMITECH**.

### Bước 2: Thiết kế UI/UX & bố cục chuyển đổi
Sắp xếp lại hành trình người đọc từ tiêu đề, lợi ích chính, bằng chứng thực tế (Case Study) cho đến nút kêu gọi hành động (CTA) chốt đơn rõ ràng.

### Bước 3: Lập trình tốc độ cao & gắn đo lường
Triển khai trên kiến trúc Next.js hiện đại, cấu hình chứng chỉ bảo mật SSL, gắn mã theo dõi Google Analytics 4, Facebook Pixel và TikTok Pixel.

### Bước 4: Bàn giao CMS & đồng hành Marketing
Hướng dẫn sử dụng trang quản trị Admin CMS, kiểm tra SEO tổng thể và hỗ trợ vận hành quảng cáo đa kênh kéo khách hàng tiềm năng đều đặn.`;

  const pillarExtra = `
## 4. Những sai lầm thường gặp khi triển khai ${kw}
- **Chỉ chú trọng giá rẻ mà bỏ qua tốc độ:** Website tải chậm trên 3 giây sẽ khiến hơn 50% khách từ quảng cáo di động thoát ngay trước khi xem sản phẩm.
- **Thiếu đo lường chuyển đổi thực tế:** Không gắn Pixel hoặc Form lưu về CRM khiến bạn không biết chiến dịch quảng cáo nào đang mang lại đơn hàng thật.
- **Nội dung ngắn, không trả lời đúng câu hỏi khách hàng:** Thiếu bảng so sánh, quy trình và câu hỏi thường gặp khiến website khó lên Top Google bền vững.
- **Không tối ưu hiển thị điện thoại:** Hơn 75% lưu lượng mua hàng đến từ smartphone; nút gọi nhanh và nút đặt hàng phải luôn dễ bấm bằng ngón tay cái.

## 5. Kết hợp ${kw} với dịch vụ Marketing & AI để nhân đôi doanh thu
Sau khi nền tảng kỹ thuật hoàn tất, bạn nên kết hợp đồng bộ 3 đòn bẩy tăng trưởng:
- **Quảng cáo đa kênh (Google / Meta / TikTok Ads):** Thu hút khách hàng đang có nhu cầu mua ngay trong tuần đầu tiên.
- **SEO Tổng thể & Viết bài dài chuẩn E-E-A-T:** Xây dựng nguồn khách hàng tự nhiên miễn phí và bền vững theo thời gian.
- **AI Chatbot chốt đơn 24/7:** Tự động tư vấn bảng giá, đặt lịch hẹn và gửi số điện thoại khách nóng về Zalo ngay cả ngoài giờ hành chính.`;

  const faqAndCta = `
## Câu hỏi thường gặp (FAQ)
### Thời gian hoàn thiện thực tế mất bao lâu?
Với gói cơ bản, DEMITECH bàn giao hoàn chỉnh trong **24h–48h**. Với các dự án doanh nghiệp hoặc tích hợp hiệu ứng 3D nâng cao, thời gian dao động từ 2–4 tuần tùy độ phức tạp.

### Tôi có thể tự chỉnh sửa nội dung và viết bài SEO sau này không?
Có. Mọi website đều tích hợp hệ quản trị **Admin CMS** dễ sử dụng, có sẵn bộ chấm điểm SEO thời gian thực và xem trước kết quả hiển thị trên Google.

> Liên hệ DEMITECH ngay hôm nay để nhận bộ mẫu giao diện, xem thử hiệu ứng 3D phù hợp ngành hàng và nhận tư vấn ${kw} miễn phí!`;

  let finalBody = intro + "\n" + faqAndCta;
  if (lengthMode === "long") {
    finalBody = intro + "\n" + comparison + "\n" + processSection + "\n" + faqAndCta;
  } else if (lengthMode === "pillar") {
    finalBody =
      intro +
      "\n" +
      comparison +
      "\n" +
      processSection +
      "\n" +
      pillarExtra +
      "\n" +
      faqAndCta;
  }

  return {
    title: `${capKw}: Hướng dẫn chi tiết & bảng giá mới nhất tại DEMITECH`,
    metaDescription: `Tìm hiểu giải pháp ${kw} chuẩn SEO & tốc độ cao tại DEMITECH. So sánh gói chi tiết, quy trình 4 bước rõ ràng kèm tư vấn Marketing ra đơn thực chiến.`,
    body: finalBody,
  };
}

export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const keyword =
      typeof body?.keyword === "string" && body.keyword.trim()
        ? body.keyword.trim()
        : "làm web nhanh 24h-48h giá rẻ";
    const category =
      typeof body?.category === "string" && body.category.trim()
        ? body.category.trim()
        : "Thiết kế Web 24h–48h";
    const lengthMode: "standard" | "long" | "pillar" =
      body?.lengthMode === "pillar"
        ? "pillar"
        : body?.lengthMode === "standard"
        ? "standard"
        : "long";

    const wordGoal =
      lengthMode === "pillar"
        ? "1200-1600 từ (chuyên sâu Pillar)"
        : lengthMode === "long"
        ? "750-1000 từ"
        : "350-500 từ";

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey && apiKey !== "your-gemini-api-key-here") {
      try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        const prompt = `Bạn là chuyên gia SEO & Content Marketing của DEMITECH. Hãy viết một bài viết chuẩn SEO Google & AI Search bằng tiếng Việt cho từ khóa chính "${keyword}" thuộc chuyên mục "${category}".
Độ dài mục tiêu: ${wordGoal}.
Trả về JSON thuần (không bọc markdown code fence) gồm 3 trường:
- "title": Tiêu đề H1 hấp dẫn chứa từ khóa chính (45-65 ký tự)
- "metaDescription": Mô tả Meta Description chứa từ khóa chính (120-158 ký tự)
- "body": Nội dung Markdown dài đúng mục tiêu, mở đầu 100 từ đầu có chứa từ khóa chính, chia rõ các thẻ ## H2 và ### H3, có ít nhất 1 bảng so sánh Markdown (| col | col |), danh sách gạch đầu dòng **in đậm**, mục ## Câu hỏi thường gặp (FAQ) với 2-3 câu hỏi H3, và kết thúc bằng 1 dòng trích dẫn > CTA liên hệ DEMITECH.`;

        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        });

        if (response.ok) {
          const result = await response.json();
          const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const cleaned = rawText
              .replace(/^```json\s*/i, "")
              .replace(/^```\s*/i, "")
              .replace(/```\s*$/i, "")
              .trim();
            const parsed = JSON.parse(cleaned);
            if (parsed.title && parsed.metaDescription && parsed.body) {
              return NextResponse.json({ ...parsed, source: "gemini" });
            }
          }
        }
      } catch (err) {
        console.warn("Gemini SEO draft fallback triggered:", err);
      }
    }

    return NextResponse.json({
      ...buildFallbackSEODraft(keyword, category, lengthMode),
      source: "fallback",
    });
  } catch {
    return NextResponse.json(
      { error: "Lỗi tạo bài viết SEO." },
      { status: 500 }
    );
  }
}
