export type IndustryTemplateId =
  | "fashion"
  | "travel"
  | "realestate"
  | "beauty"
  | "logo"
  | "tech";

export type Animation3DPreset =
  | "scrollytelling"
  | "orbital"
  | "pulse"
  | "explode"
  | "flip"
  | "crystal";

export interface EffectCatalogItem {
  id: IndustryTemplateId;
  bgPreset: Animation3DPreset;
  industry: string;
  title: string;
  subtitle: string;
  desc: string;
  price: number; // Million VND
  priceLabel: string;
  extraDays: string;
  extraWeeks: number; // Used in estimator week calc (0 means adds days)
  compatibleComponents: string[];
  imageEffectName: string;
  imageCardTitle: string;
  imageCardMeta: string;
  defaultButtonId: string;
  defaultBtnLabel: string;
  recommendedForWebIds: string[]; // "express" | "corp" | "ecom"
}

export interface ButtonStyleItem {
  id: string;
  name: string;
  desc: string;
  className: string;
  codeSnippet: string;
}

export const EFFECTS_CATALOG: EffectCatalogItem[] = [
  {
    id: "fashion",
    bgPreset: "orbital",
    industry: "Thời trang & Giày dép",
    title: "3D Sneaker & Lookbook Showcase",
    subtitle: "Quần áo, Giày dép, Phụ kiện",
    desc: "Mô hình giày/sản phẩm xoay 3D theo chuột kết hợp vòng sáng trưng bày và hiệu ứng hạt lấp lánh, giúp tăng tỷ lệ xem chi tiết sản phẩm.",
    price: 4.5,
    priceLabel: "+4.5 Tr",
    extraDays: "+2 ngày",
    extraWeeks: 0,
    compatibleComponents: [
      "Chọn size nhanh (Size Pill)",
      "Zoom ảnh Lookbook 3D",
      "Badge Flash Sale nhấp nháy",
    ],
    imageEffectName: "Lookbook 3D Tilt & Shine",
    imageCardTitle: "Sneaker Limited Edition 2026",
    imageCardMeta: "1.890.000đ • Còn đủ size 38–43",
    defaultButtonId: "crimson-3d",
    defaultBtnLabel: "Thêm vào giỏ hàng",
    recommendedForWebIds: ["ecom", "express"],
  },
  {
    id: "travel",
    bgPreset: "crystal",
    industry: "Du lịch & Hành trình",
    title: "3D Globe & Flight Path",
    subtitle: "Tour du lịch, Vé máy bay, Resort",
    desc: "Quả địa cầu 3D cùng quỹ đạo đường bay và điểm ghim hành trình chuyển động mượt mà, gợi cảm hứng xê dịch ngay từ màn hình đầu tiên.",
    price: 5.5,
    priceLabel: "+5.5 Tr",
    extraDays: "+3 ngày",
    extraWeeks: 1,
    compatibleComponents: [
      "Timeline hành trình chuyến đi",
      "Thẻ điểm đến Parallax",
      "Form đặt Tour 1 chạm",
    ],
    imageEffectName: "Ken Burns Panorama Card",
    imageCardTitle: "Hành trình Khám phá Phú Quốc 4N3Đ",
    imageCardMeta: "Bay khứ hồi • Resort 5 sao",
    defaultButtonId: "magnetic-outline",
    defaultBtnLabel: "Đặt lịch trình ngay",
    recommendedForWebIds: ["corp", "ecom"],
  },
  {
    id: "realestate",
    bgPreset: "scrollytelling",
    industry: "Bất động sản & Kiến trúc",
    title: "3D Architectural Blueprint",
    subtitle: "Dự án căn hộ, Biệt thự, Nội thất",
    desc: "Khối tòa nhà 3D kết hợp khung lưới kiến trúc (Blueprint Wireframe) xoay đa góc nhìn giúp khách hàng hình dung quy mô dự án trực quan.",
    price: 6.5,
    priceLabel: "+6.5 Tr",
    extraDays: "+4 ngày",
    extraWeeks: 1,
    compatibleComponents: [
      "Thanh kéo Before / After nội thất",
      "Thẻ thông số diện tích & hướng",
      "Popup nhận mặt bằng",
    ],
    imageEffectName: "Architectural Glass Reveal",
    imageCardTitle: "Skyline Residence — Phân khu River",
    imageCardMeta: "Chiết khấu 8% • Bàn giao Q4",
    defaultButtonId: "obsidian-pill",
    defaultBtnLabel: "Nhận bảng giá & mặt bằng",
    recommendedForWebIds: ["corp"],
  },
  {
    id: "beauty",
    bgPreset: "crystal",
    industry: "Làm đẹp, Mỹ phẩm & Spa",
    title: "3D Serum & Crystal Halo",
    subtitle: "Mỹ phẩm, Thẩm mỹ viện, Skincare",
    desc: "Chai tinh chất 3D lơ lửng không trọng lực giữa vòng hào quang mềm mại và hạt bokeh ánh sáng, tôn vinh sự sang trọng và tinh khiết.",
    price: 4.0,
    priceLabel: "+4.0 Tr",
    extraDays: "+2 ngày",
    extraWeeks: 0,
    compatibleComponents: [
      "So sánh da Trước / Sau",
      "Thẻ thành phần kính mờ",
      "Đặt lịch Spa tự động",
    ],
    imageEffectName: "Soft Pearl Frosted Card",
    imageCardTitle: "Tinh chất Phục hồi Chuyên sâu",
    imageCardMeta: "An toàn mọi loại da • Chuẩn Spa",
    defaultButtonId: "pearl-glass",
    defaultBtnLabel: "Đặt lịch soi da miễn phí",
    recommendedForWebIds: ["express", "ecom"],
  },
  {
    id: "logo",
    bgPreset: "explode",
    industry: "Logo & Hiệu ứng hạt",
    title: "3D Brand Emblem & Particle Morph",
    subtitle: "Giới thiệu thương hiệu, Preloader",
    desc: "Biểu tượng Logo 3D kim loại kết hợp đám mây hạt hội tụ và vòng quỹ đạo, tạo màn chào sân ấn tượng cho mọi website doanh nghiệp.",
    price: 2.5,
    priceLabel: "+2.5 Tr",
    extraDays: "+1 ngày",
    extraWeeks: 0,
    compatibleComponents: [
      "Preloader 0% → 100% theo logo",
      "Header Logo nam châm",
      "Splash Screen tương tác",
    ],
    imageEffectName: "Metallic Logo Sheen",
    imageCardTitle: "Bộ nhận diện Thương hiệu Số",
    imageCardMeta: "Chuẩn Vector & WebGL 60fps",
    defaultButtonId: "gradient-sweep",
    defaultBtnLabel: "Khám phá câu chuyện thương hiệu",
    recommendedForWebIds: ["express", "corp", "ecom"],
  },
  {
    id: "tech",
    bgPreset: "pulse",
    industry: "Công nghệ, SaaS & AI",
    title: "Neural AI Core & 3D Charts",
    subtitle: "Phần mềm, Agency, E-Commerce",
    desc: "Lõi năng lượng AI đa diện kết hợp biểu đồ cột tăng trưởng 3D và luồng hạt dữ liệu, thể hiện sức mạnh công nghệ và tốc độ.",
    price: 5.0,
    priceLabel: "+5.0 Tr",
    extraDays: "+3 ngày",
    extraWeeks: 1,
    compatibleComponents: [
      "Thanh đo tốc độ tải trang",
      "Bảng tính ROI Marketing",
      "AI Chatbot tư vấn 24/7",
    ],
    imageEffectName: "Cyber Telemetry Card",
    imageCardTitle: "Nền tảng Tự động hóa Doanh thu",
    imageCardMeta: "Tốc độ 0.68s • +280% ROAS",
    defaultButtonId: "tactile-shadow",
    defaultBtnLabel: "Trải nghiệm Demo ngay",
    recommendedForWebIds: ["corp", "ecom"],
  },
];

export const BUTTON_STYLES: ButtonStyleItem[] = [
  {
    id: "crimson-3d",
    name: "Crimson Glow 3D",
    desc: "Nút đỏ chủ đạo nổi khối kèm hiệu ứng phát sáng khi rê chuột.",
    className:
      "px-6 py-3 rounded-full bg-gradient-to-r from-[#E60000] to-[#B91C1C] text-white font-semibold shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 transition-all",
    codeSnippet: "btn-glow px-6 py-3 rounded-full text-white font-semibold",
  },
  {
    id: "obsidian-pill",
    name: "Obsidian Pill",
    desc: "Nút đen tuyền tối giản, tương phản cao trên nền trắng sáng.",
    className:
      "px-6 py-3 rounded-full bg-slate-900 hover:bg-brandRed text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all",
    codeSnippet:
      "px-6 py-3 rounded-full bg-slate-900 hover:bg-brandRed text-white font-semibold transition-all",
  },
  {
    id: "pearl-glass",
    name: "Pearl Glass Frosted",
    desc: "Nút kính mờ thanh lịch với viền ánh kim và chữ đậm.",
    className:
      "px-6 py-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 hover:border-brandRed text-slate-900 hover:text-brandRed font-semibold shadow-sm hover:shadow-md transition-all",
    codeSnippet:
      "px-6 py-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 hover:border-brandRed text-slate-900 font-semibold transition-all",
  },
  {
    id: "magnetic-outline",
    name: "Magnetic Outline Red",
    desc: "Nút viền đỏ sắc nét, tự động lấp đầy màu khi tương tác.",
    className:
      "px-6 py-3 rounded-xl border-2 border-brandRed text-brandRed hover:bg-brandRed hover:text-white font-bold tracking-wide transition-all",
    codeSnippet:
      "px-6 py-3 rounded-xl border-2 border-brandRed text-brandRed hover:bg-brandRed hover:text-white font-bold transition-all",
  },
  {
    id: "gradient-sweep",
    name: "Gradient Sweep",
    desc: "Chuyển sắc từ đen sang đỏ rực với bo góc hiện đại.",
    className:
      "px-6 py-3 rounded-2xl bg-gradient-to-r from-slate-900 via-red-700 to-brandRed text-white font-semibold shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all",
    codeSnippet:
      "px-6 py-3 rounded-2xl bg-gradient-to-r from-slate-900 via-red-700 to-brandRed text-white font-semibold transition-all",
  },
  {
    id: "tactile-shadow",
    name: "Tactile Brutal 3D",
    desc: "Nút bấm nổi 3D cứng cáp, nhấn xuống có cảm giác cơ học.",
    className:
      "px-6 py-3 rounded-xl bg-white border-2 border-slate-900 text-slate-900 font-bold shadow-[4px_4px_0px_#E60000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#E60000] transition-all",
    codeSnippet:
      "px-6 py-3 rounded-xl bg-white border-2 border-slate-900 text-slate-900 font-bold shadow-[4px_4px_0px_#E60000] transition-all",
  },
];

export interface QuoteEffectItem {
  id: IndustryTemplateId;
  title: string;
  industry: string;
  price: number;
  extraDays: string;
  extraWeeks: number;
  buttonStyleId: string;
  buttonStyleName: string;
  particleDensity: "low" | "medium" | "high";
}

