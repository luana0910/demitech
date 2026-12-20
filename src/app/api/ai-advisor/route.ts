import { NextRequest, NextResponse } from "next/server";

function buildOfflineBlueprint(query: string): string {
  return `**GỢI Ý GIẢI PHÁP TỪ DEMITECH**
Nhu cầu: "${query}"

- **1. Gói Website:** Triển khai gói **Web Nhanh 24h–48h** (từ 2.9 Tr) chuẩn Mobile, gắn sẵn nút Zalo, Hotline & Pixel quảng cáo.
- **2. Dịch vụ Marketing:** Chạy quảng cáo Google/Facebook/TikTok nhắm đúng tệp khách hàng có nhu cầu mua ngay kết hợp SEO từ khóa ngành.
- **3. Tự động hóa:** Tích hợp **AI Chatbot 24/7** tự động báo giá và gửi số điện thoại khách về Zalo cho bạn.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json(
        { error: "Vui lòng nhập nhu cầu tư vấn." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey && apiKey !== "your-gemini-api-key-here") {
      try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Khách hàng hỏi: "${query}". Hãy đóng vai Chuyên viên Tư vấn của công ty DEMITECH (chuyên làm Web nhanh giá rẻ 24h-48h từ 2.9 triệu, Web doanh nghiệp và Dịch vụ Marketing đa kênh/SEO/AI Chatbot), đề xuất ngắn gọn 3 gạch đầu dòng rõ ràng bằng tiếng Việt phù hợp với nhu cầu trên.`,
                  },
                ],
              },
            ],
          }),
        });

        if (response.ok) {
          const result = await response.json();
          const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            return NextResponse.json({ reply: text, source: "gemini" });
          }
        }
      } catch (err) {
        console.warn("Gemini API fallback triggered:", err);
      }
    }

    return NextResponse.json({
      reply: buildOfflineBlueprint(query),
      source: "fallback",
    });
  } catch {
    return NextResponse.json(
      { error: "Lỗi xử lý yêu cầu tư vấn." },
      { status: 500 }
    );
  }
}

