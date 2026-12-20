"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Clock,
  Eye,
  FileCode2,
  Files,
  Lock,
  LogOut,
  Maximize2,
  Minimize2,
  PenTool,
  Plus,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  Table2,
  Image as ImageIcon,
  HelpCircle,
} from "lucide-react";
import type { SiteSettingsData } from "@/lib/settings";
import { evaluateSEO, formatMarkdownBody, slugifyVN } from "@/lib/seo";
import { useToast } from "./ToastContext";
import { useScene3D } from "./Scene3DContext";

export interface LeadRecord {
  id: number;
  name: string;
  phone: string;
  need: string;
  source: string;
  budget: string | null;
  status: string;
  createdAt: string;
}

export interface PostRecord {
  id: number;
  slug: string;
  title: string;
  keyword: string;
  category: string;
  metaDescription: string;
  body: string;
  seoScore: number;
  status: string;
  publishedDate: string;
}

type AdminTab = "overview" | "components" | "seo-writer" | "posts-list";
type EditorViewMode = "write" | "preview" | "split";
type DraftLengthMode = "standard" | "long" | "pillar";

const DRAFT_STORAGE_KEY = "demitech_admin_seo_autosave_v1";

const longFormTemplates = [
  {
    id: "guide",
    label: "Mẫu Cẩm nang A–Z",
    snippet: `\n## Tổng quan về chủ đề\nĐoạn mở đầu ngắn gọn, trả lời trực tiếp vấn đề người đọc đang tìm kiếm.\n\n## Lợi ích cốt lõi cần nắm rõ\n- **Lợi ích 1:** Giải thích cụ thể kèm số liệu nếu có.\n- **Lợi ích 2:** Nêu rõ tác động đến doanh thu / trải nghiệm khách hàng.\n\n## Quy trình triển khai chi tiết\n### Bước 1: Chuẩn bị dữ liệu & mục tiêu\nMô tả ngắn gọn công việc cần làm.\n\n### Bước 2: Triển khai & tối ưu\nMô tả kỹ thuật dễ hiểu cho cả người không chuyên.\n\n## Câu hỏi thường gặp (FAQ)\n### Chi phí triển khai khoảng bao nhiêu?\nTrả lời rõ ràng và minh bạch theo từng quy mô.\n\n> Liên hệ DEMITECH để được tư vấn miễn phí & nhận lộ trình chi tiết!\n`,
  },
  {
    id: "compare",
    label: "Mẫu So sánh & Bảng giá",
    snippet: `\n## Bảng so sánh chi tiết các lựa chọn\n| Tiêu chí | Phương án A | Phương án B |\n| --- | --- | --- |\n| Thời gian | 24h – 48h | 2 – 3 tuần |\n| Mức độ tùy biến | Theo mẫu chuẩn ngành | Thiết kế độc quyền |\n| Chi phí tham khảo | Từ 2.9 Tr | 15 – 35 Tr |\n\n## Nên chọn phương án nào cho doanh nghiệp của bạn?\n- Chọn **Phương án A** khi cần ra mắt nhanh, tiết kiệm chi phí.\n- Chọn **Phương án B** khi muốn xây dựng thương hiệu lâu dài.\n`,
  },
  {
    id: "faq",
    label: "Chèn khối FAQ chuẩn AI",
    snippet: `\n## Câu hỏi thường gặp (FAQ)\n### Câu hỏi 1: Bao lâu thì thấy hiệu quả?\nTùy vào ngành hàng, thường sau 1–2 tuần đối với quảng cáo và 2–4 tháng đối với SEO tổng thể.\n\n### Câu hỏi 2: Có hỗ trợ bảo hành và cập nhật sau bàn giao không?\nCó, DEMITECH hỗ trợ kỹ thuật dài hạn và hướng dẫn quản trị CMS chi tiết.\n`,
  },
];

interface AdminClientProps {
  initialAuthenticated: boolean;
  initialSettings: SiteSettingsData;
  initialLeads: LeadRecord[];
  initialPosts: PostRecord[];
  initialTab?: string;
}

export function AdminClient({
  initialAuthenticated,
  initialSettings,
  initialLeads,
  initialPosts,
  initialTab,
}: AdminClientProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const { toggle3D } = useScene3D();

  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const validTab = (
    ["overview", "components", "seo-writer", "posts-list"].includes(
      initialTab || ""
    )
      ? initialTab
      : "overview"
  ) as AdminTab;
  const [activeTab, setActiveTab] = useState<AdminTab>(validTab);

  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [settingsForm, setSettingsForm] =
    useState<SiteSettingsData>(initialSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  const [posts, setPosts] = useState<PostRecord[]>(initialPosts);
  const [editPostId, setEditPostId] = useState<number | null>(null);
  const [seoKeyword, setSeoKeyword] = useState("làm web nhanh 24h-48h giá rẻ");
  const [seoCategory, setSeoCategory] = useState("Thiết kế Web 24h–48h");
  const [seoTitle, setSeoTitle] = useState(
    "Dịch vụ làm web nhanh 24h-48h giá rẻ trọn gói chuẩn SEO tại DEMITECH"
  );
  const [seoMeta, setSeoMeta] = useState(
    "Cần làm web nhanh 24h-48h giá rẻ để chạy quảng cáo? DEMITECH thiết kế website trọn gói chỉ từ 2.9 triệu, chuẩn Mobile, chuẩn SEO và tích hợp AI chốt đơn 24/7."
  );
  const [seoBody, setSeoBody] = useState(
    `Dịch vụ làm web nhanh 24h-48h giá rẻ đang là giải pháp tối ưu nhất giúp các chủ shop, startup và doanh nghiệp nhanh chóng sở hữu kênh bán hàng chuyên nghiệp trên Internet mà không tốn quá nhiều chi phí ban đầu.

## 1. Vì sao nên chọn làm web nhanh 24h-48h giá rẻ tại DEMITECH?
Thay vì phải chờ đợi từ 3 đến 4 tuần với mức chi phí đắt đỏ, quy trình triển khai tinh gọn tại DEMITECH giúp bạn lên sóng website hoàn chỉnh chỉ trong vòng 1 đến 2 ngày làm việc:
- **Bàn giao siêu tốc 24h–48h:** Kịp thời chạy quảng cáo Google Ads, Facebook Ads, TikTok Ads cho các chiến dịch mở bán.
- **Chi phí tiết kiệm chỉ từ 2.9 Triệu:** Tặng kèm chứng chỉ bảo mật SSL, tối ưu tốc độ tải trang dưới 1 giây.
- **Chuẩn giao diện di động & chuẩn SEO:** Hiển thị sắc nét trên mọi dòng điện thoại và thân thiện với bộ máy tìm kiếm Google.

## 2. Tích hợp sẵn công cụ Marketing & AI chốt đơn 24/7
Mỗi website do DEMITECH bàn giao đều được gắn sẵn nút gọi nhanh Hotline, chat Zalo, Pixel đo lường chuyển đổi và tùy chọn tích hợp AI Chatbot tự động tư vấn khách hàng 24/7.

## Câu hỏi thường gặp (FAQ)
### Tôi có thể tự sửa bài viết và hình ảnh sau khi nhận web không?
Có. Bạn được bàn giao hệ thống Admin CMS dễ dùng kèm hướng dẫn chi tiết.

> Liên hệ DEMITECH ngay hôm nay để nhận bộ mẫu giao diện và tư vấn làm web nhanh 24h-48h giá rẻ miễn phí!`
  );

  // Long-form editor productivity states
  const [editorMode, setEditorMode] = useState<EditorViewMode>("write");
  const [focusMode, setFocusMode] = useState(false);
  const [lengthMode, setLengthMode] = useState<DraftLengthMode>("long");
  const [autosaveStatus, setAutosaveStatus] = useState<string>("");
  const [hasSavedDraft, setHasSavedDraft] = useState(false);

  const [generatingAI, setGeneratingAI] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const seoEval = evaluateSEO(seoKeyword, seoTitle, seoMeta, seoBody);

  // Check if an autosaved draft exists on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        setHasSavedDraft(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Debounced autosave while writing long articles in SEO Studio
  useEffect(() => {
    if (!authenticated || activeTab !== "seo-writer") return;
    if (!seoTitle.trim() && !seoBody.trim()) return;

    const timer = setTimeout(() => {
      try {
        const payload = {
          editPostId,
          seoKeyword,
          seoCategory,
          seoTitle,
          seoMeta,
          seoBody,
          savedAt: new Date().toLocaleTimeString("vi-VN"),
        };
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
        setAutosaveStatus(`Đã tự lưu lúc ${payload.savedAt}`);
        setHasSavedDraft(true);
      } catch {
        // Ignore quota errors
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [
    authenticated,
    activeTab,
    editPostId,
    seoKeyword,
    seoCategory,
    seoTitle,
    seoMeta,
    seoBody,
  ]);

  const restoreAutosavedDraft = () => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setEditPostId(parsed.editPostId ?? null);
      setSeoKeyword(parsed.seoKeyword ?? "");
      setSeoCategory(parsed.seoCategory ?? "Thiết kế Web 24h–48h");
      setSeoTitle(parsed.seoTitle ?? "");
      setSeoMeta(parsed.seoMeta ?? "");
      setSeoBody(parsed.seoBody ?? "");
      showToast(
        "Đã khôi phục bản nháp!",
        `Bản nháp được lưu lúc ${parsed.savedAt || "gần đây"}.`
      );
    } catch {
      showToast("Không thể khôi phục", "Dữ liệu bản nháp không hợp lệ.");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const d = await res.json();
        showToast("Đăng nhập thất bại", d.error || "Sai mật khẩu quản trị.");
        return;
      }
      const [leadsRes, postsRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/posts"),
      ]);
      if (leadsRes.ok) {
        const lData = await leadsRes.json();
        setLeads(lData.leads || []);
      }
      if (postsRes.ok) {
        const pData = await postsRes.json();
        setPosts(pData.posts || []);
      }

      setAuthenticated(true);
      setPassword("");
      showToast("Đăng nhập thành công!", "Chào mừng bạn đến DEMITECH Admin CMS.");
      router.refresh();
    } catch {
      showToast("Lỗi kết nối", "Không thể xác thực lúc này.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
    setPosts([]);
  };

  const cycleLeadStatus = async (lead: LeadRecord) => {
    const order = ["Mới", "Đã gọi Zalo", "Chốt hợp đồng"];
    const nextStatus = order[(order.indexOf(lead.status) + 1) % order.length];

    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: lead.id, status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      setLeads((prev) =>
        prev.map((l) => (l.id === lead.id ? { ...l, status: nextStatus } : l))
      );
      showToast(
        "Đã cập nhật trạng thái khách hàng",
        `${lead.name} → ${nextStatus}`
      );
    } catch {
      showToast("Lỗi cập nhật", "Không thể cập nhật trạng thái Lead.");
    }
  };

  const saveCMSComponents = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      if (!res.ok) throw new Error("Failed");
      toggle3D(settingsForm.enable3D);
      router.refresh();
      showToast(
        "Đã cập nhật Website thành công!",
        "Các thay đổi về nội dung, bảng giá Web 24h–48h và cấu hình hiển thị đã được lưu vào Database."
      );
    } catch {
      showToast("Lỗi lưu cấu hình", "Vui lòng thử lại.");
    } finally {
      setSavingSettings(false);
    }
  };

  const insertSEOTag = (prefix: string, suffix: string) => {
    const ta = bodyRef.current;
    if (!ta) {
      setSeoBody((prev) => prev + prefix + suffix);
      return;
    }
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = seoBody.substring(start, end) || "Nội dung mục";
    const updated =
      seoBody.substring(0, start) +
      prefix +
      selected +
      suffix +
      seoBody.substring(end);
    setSeoBody(updated);
    setTimeout(() => {
      ta.focus();
      const cursor = start + prefix.length + selected.length + suffix.length;
      ta.setSelectionRange(cursor, cursor);
    }, 20);
  };

  const appendTemplate = (snippet: string, label: string) => {
    setSeoBody((prev) => (prev.trim() ? `${prev.trim()}\n${snippet}` : snippet.trim()));
    showToast("Đã chèn khung nội dung!", `Đã thêm "${label}" vào cuối bài viết.`);
  };

  const generateAISEODraft = async () => {
    setGeneratingAI(true);
    try {
      const res = await fetch("/api/ai-seo-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyword: seoKeyword,
          category: seoCategory,
          lengthMode,
        }),
      });
      const data = await res.json();
      if (data.title) setSeoTitle(data.title);
      if (data.metaDescription) setSeoMeta(data.metaDescription);
      if (data.body) setSeoBody(data.body);
      showToast(
        "AI đã tạo bài viết chuẩn SEO!",
        `Đã sinh nội dung theo chế độ "${
          lengthMode === "pillar"
            ? "Chuyên sâu Pillar"
            : lengthMode === "long"
            ? "Bài dài chuẩn SEO"
            : "Ngắn gọn"
        }".`
      );
    } catch {
      showToast("Lỗi AI", "Không thể tạo nháp lúc này.");
    } finally {
      setGeneratingAI(false);
    }
  };

  const resetSEOEditor = () => {
    setEditPostId(null);
    setSeoKeyword("");
    setSeoTitle("");
    setSeoMeta("");
    setSeoBody("");
    setAutosaveStatus("");
  };

  const saveOrPublishArticle = async (status: "DRAFT" | "PUBLISHED") => {
    if (!seoTitle.trim() || !seoBody.trim()) {
      showToast(
        "Thiếu thông tin bài viết",
        "Vui lòng nhập đầy đủ Tiêu đề và Nội dung trước khi lưu."
      );
      return;
    }

    setSavingPost(true);
    try {
      const method = editPostId ? "PUT" : "POST";
      const res = await fetch("/api/posts", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editPostId,
          title: seoTitle,
          keyword: seoKeyword || "dịch vụ demitech",
          category: seoCategory,
          metaDescription: seoMeta,
          body: seoBody,
          status,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const saved: PostRecord = data.post;

      if (editPostId) {
        setPosts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      } else {
        setPosts((prev) => [saved, ...prev]);
      }

      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
        setHasSavedDraft(false);
        setAutosaveStatus("");
      } catch {
        // Ignore storage errors
      }

      showToast(
        status === "PUBLISHED"
          ? "Đã xuất bản bài viết lên Blog!"
          : "Đã lưu bản nháp!",
        `Bài viết "${saved.title}" đạt ${saved.seoScore}/100 điểm chuẩn SEO.`
      );
      setFocusMode(false);
      setActiveTab("posts-list");
      router.refresh();
    } catch {
      showToast("Lỗi lưu bài viết", "Vui lòng kiểm tra lại dữ liệu.");
    } finally {
      setSavingPost(false);
    }
  };

  const editArticleInStudio = (post: PostRecord) => {
    setEditPostId(post.id);
    setSeoKeyword(post.keyword);
    setSeoCategory(post.category);
    setSeoTitle(post.title);
    setSeoMeta(post.metaDescription);
    setSeoBody(post.body);
    setActiveTab("seo-writer");
  };

  const deleteArticle = async (id: number) => {
    try {
      const res = await fetch(`/api/posts?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setPosts((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
      showToast(
        "Đã xóa bài viết",
        "Danh sách bài viết trên Blog đã được cập nhật."
      );
    } catch {
      showToast("Lỗi xóa bài viết", "Vui lòng thử lại.");
    }
  };

  if (!authenticated) {
    return (
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
        <div className="glass-card rounded-3xl p-8 max-w-md w-full border border-brandRed/30 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-brandRed/30 flex items-center justify-center">
              <Lock className="w-6 h-6 text-brandRed" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                DEMITECH Admin CMS
              </h1>
              <p className="text-xs text-slate-500">
                Khu vực bảo mật • Đăng nhập để quản lý hệ thống
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1.5">
                Mật khẩu quản trị
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full btn-glow py-3 rounded-xl text-sm font-semibold text-white"
            >
              {authLoading ? "Đang xác thực..." : "Đăng nhập Admin CMS"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const publishedCount = posts.filter((p) => p.status === "PUBLISHED").length;
  const avgSeo = posts.length
    ? Math.round(posts.reduce((acc, p) => acc + p.seoScore, 0) / posts.length)
    : 0;

  return (
    <section
      className={`relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 mx-auto ${
        focusMode && activeTab === "seo-writer" ? "max-w-[96vw]" : "max-w-7xl"
      }`}
    >
      {/* Top Bar */}
      {!focusMode && (
        <div className="glass-card rounded-3xl p-5 sm:p-6 mb-8 border border-brandRed/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brandRed to-red-800 flex items-center justify-center text-white shadow-lg shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  DEMITECH Admin CMS &amp; SEO Studio
                </h1>
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                  ĐỒNG BỘ LIVE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Quản lý nội dung website, theo dõi khách hàng đăng ký và viết
                bài dài chuẩn SEO xuất bản tức thì.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 transition-all"
            >
              <Eye className="w-4 h-4 text-brandRed" />
              <span>Xem Trang chủ</span>
            </Link>
            <Link
              href="/blog"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 transition-all"
            >
              <BookOpen className="w-4 h-4 text-slate-700" />
              <span>Xem Blog SEO</span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-brandRed border border-red-200 text-xs font-semibold text-brandRed hover:text-white inline-flex items-center gap-1.5 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      {!focusMode && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
          {[
            {
              key: "overview" as AdminTab,
              label: "Tổng quan & Leads",
              icon: BarChart3,
            },
            {
              key: "components" as AdminTab,
              label: "Sửa Thành phần Web",
              icon: Sliders,
            },
            {
              key: "seo-writer" as AdminTab,
              label: "Viết bài chuẩn SEO",
              icon: PenTool,
            },
            {
              key: "posts-list" as AdminTab,
              label: `Quản lý Bài viết (${posts.length})`,
              icon: Files,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
                  active
                    ? "bg-gradient-to-r from-brandRed to-red-700 text-white shadow-lg"
                    : "glass-card text-slate-700 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 1: OVERVIEW & LEADS */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5 border-l-4 border-l-brandRed">
              <div className="text-xs text-slate-500 font-mono">
                KHÁCH ĐĂNG KÝ (LEADS)
              </div>
              <div className="font-display text-3xl font-bold text-slate-900 mt-1">
                {leads.length}
              </div>
              <div className="text-xs text-brandRed mt-1">
                +100% đồng bộ từ Form Web
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 border-l-4 border-l-slate-900">
              <div className="text-xs text-slate-500 font-mono">
                ĐƠN WEB 24H–48H
              </div>
              <div className="font-display text-3xl font-bold text-slate-900 mt-1">
                12
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Đang bàn giao đúng tiến độ
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 border-l-4 border-l-brandRed">
              <div className="text-xs text-slate-500 font-mono">
                BÀI VIẾT CHUẨN SEO
              </div>
              <div className="font-display text-3xl font-bold text-slate-900 mt-1">
                {publishedCount}
              </div>
              <div className="text-xs text-brandRed mt-1">
                Đã xuất bản trên Blog
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 border-l-4 border-l-slate-900">
              <div className="text-xs text-slate-500 font-mono">
                ĐIỂM SEO TRUNG BÌNH
              </div>
              <div className="font-display text-3xl font-bold text-brandRed mt-1">
                {avgSeo}/100
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Chuẩn Google &amp; AI Search
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Danh sách Khách hàng đăng ký tư vấn &amp; báo giá
                </h2>
                <p className="text-xs text-slate-500">
                  Bao gồm cả danh sách hiệu ứng 3D khách chọn từ Kho 3D &amp;
                  Bảng dự toán.
                </p>
              </div>
              <span className="font-mono text-xs text-brandRed bg-red-50 px-3 py-1 rounded-full border border-brandRed/25 self-start">
                Bấm vào trạng thái để cập nhật
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 font-mono text-[11px] text-slate-500 uppercase">
                    <th className="py-3 px-3">Khách hàng / Shop</th>
                    <th className="py-3 px-3">SĐT / Zalo</th>
                    <th className="py-3 px-3">Nhu cầu &amp; Hiệu ứng 3D</th>
                    <th className="py-3 px-3">Nguồn</th>
                    <th className="py-3 px-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {leads.map((lead) => {
                    let badgeClass =
                      "bg-red-50 text-brandRed border-brandRed/30";
                    if (lead.status === "Đã gọi Zalo") {
                      badgeClass =
                        "bg-amber-50 text-amber-700 border-amber-300";
                    } else if (lead.status === "Chốt hợp đồng") {
                      badgeClass =
                        "bg-emerald-50 text-emerald-700 border-emerald-300";
                    }

                    return (
                      <tr
                        key={lead.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-3.5 px-3 font-semibold text-slate-900">
                          {lead.name}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-brandRed whitespace-nowrap">
                          {lead.phone}
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 max-w-md">
                          {lead.need}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-xs text-slate-500 whitespace-nowrap">
                          {lead.source}
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <button
                            onClick={() => cycleLeadStatus(lead)}
                            className={`px-3 py-1 rounded-full font-mono text-[11px] font-semibold border ${badgeClass} hover:opacity-85 transition-opacity`}
                          >
                            {lead.status}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SITE SETTINGS EDITOR */}
      {activeTab === "components" && (
        <form
          onSubmit={saveCMSComponents}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brandRed uppercase font-semibold">
                  TRANG CHỦ HERO 3D
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Hiển thị đầu trang
                </span>
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Nhãn thông báo nổi bật (Top Badge)
                </label>
                <input
                  type="text"
                  value={settingsForm.heroBadge}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      heroBadge: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Tiêu đề chính (H1 Trang chủ)
                </label>
                <input
                  type="text"
                  value={settingsForm.heroTitle}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      heroTitle: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Mô tả ngắn dưới tiêu đề
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.heroDesc}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      heroDesc: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brandRed uppercase font-semibold">
                  BẢNG GIÁ WEB 24H–48H &amp; HOTLINE
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Đồng bộ toàn trang
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-1.5">
                    Giá gói Web Nhanh 24h–48h
                  </label>
                  <input
                    type="text"
                    value={settingsForm.expressPrice}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        expressPrice: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-1.5">
                    Hotline / Zalo Tư vấn
                  </label>
                  <input
                    type="text"
                    value={settingsForm.hotline}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        hotline: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Email nhận báo giá
                </label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 space-y-4">
              <span className="font-mono text-xs text-slate-900 uppercase font-semibold block">
                BẬT / TẮT TÍNH NĂNG GIAO DIỆN
              </span>

              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Hiệu ứng 3D WebGL sắc nét
                  </div>
                  <div className="text-xs text-slate-500">
                    Bật để hiển thị WebGL 3D rõ nét; tắt để dùng chế độ giả lập 3D mượt mắt
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settingsForm.enable3D}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      enable3D: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-red-600 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Nhãn ưu đãi Web 24h–48h đầu trang
                  </div>
                  <div className="text-xs text-slate-500">
                    Hiển thị thanh thông báo trên Hero Section
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settingsForm.showBadge}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      showBadge: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-red-600 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Nút Trợ lý AI Tư vấn nổi góc trái
                  </div>
                  <div className="text-xs text-slate-500">
                    Hỗ trợ khách hàng hỏi đáp dịch vụ 24/7
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settingsForm.showCopilot}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      showCopilot: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-red-600 cursor-pointer"
                />
              </label>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="w-full btn-glow py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {savingSettings
                      ? "Đang lưu..."
                      : "Lưu & Cập nhật lên Website ngay"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: LONG-FORM SEO CONTENT STUDIO */}
      {activeTab === "seo-writer" && (
        <div
          className={`grid grid-cols-1 gap-6 items-start ${
            focusMode ? "lg:grid-cols-12" : "lg:grid-cols-12"
          }`}
        >
          {/* Main Editor Area */}
          <div
            className={`${
              focusMode ? "lg:col-span-9" : "lg:col-span-8"
            } glass-card rounded-3xl p-5 sm:p-6 space-y-4`}
          >
            {/* Studio Header Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-brandRed uppercase font-semibold">
                    SEO CONTENT STUDIO (TỐI ƯU BÀI DÀI)
                  </span>
                  {autosaveStatus && (
                    <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      {autosaveStatus}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                  {editPostId
                    ? "Chỉnh sửa bài viết SEO"
                    : "Soạn bài viết dài & Tối ưu tự động"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={lengthMode}
                  onChange={(e) =>
                    setLengthMode(e.target.value as DraftLengthMode)
                  }
                  aria-label="Chọn độ dài bài viết AI"
                  className="px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-brandRed"
                >
                  <option value="standard">Ngắn (~400 từ)</option>
                  <option value="long">Bài dài (~900 từ)</option>
                  <option value="pillar">Chuyên sâu Pillar (1.200+ từ)</option>
                </select>

                <button
                  type="button"
                  onClick={generateAISEODraft}
                  disabled={generatingAI}
                  className="btn-glow px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {generatingAI ? "AI đang viết..." : "AI Viết bài dài"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFocusMode((p) => !p)}
                  title={
                    focusMode ? "Thoát chế độ tập trung" : "Chế độ viết toàn màn hình"
                  }
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700"
                >
                  {focusMode ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Autosave restore bar */}
            {hasSavedDraft && !autosaveStatus && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800">
                <span>Phát hiện bản nháp tự lưu trước đó trên trình duyệt.</span>
                <button
                  type="button"
                  onClick={restoreAutosavedDraft}
                  className="inline-flex items-center gap-1 font-semibold underline hover:text-amber-950"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Khôi phục bản nháp</span>
                </button>
              </div>
            )}

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Từ khóa chính (Focus Keyword) *
                </label>
                <input
                  type="text"
                  value={seoKeyword}
                  onChange={(e) => setSeoKeyword(e.target.value)}
                  placeholder="VD: làm web nhanh 24h-48h giá rẻ"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">
                  Chuyên mục bài viết
                </label>
                <select
                  value={seoCategory}
                  onChange={(e) => setSeoCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
                >
                  <option value="Thiết kế Web 24h–48h">
                    Thiết kế Web 24h–48h
                  </option>
                  <option value="Dịch vụ Marketing">Dịch vụ Marketing</option>
                  <option value="AI Marketing & SEO">
                    AI Marketing &amp; SEO
                  </option>
                  <option value="Case Study Thực chiến">
                    Case Study Thực chiến
                  </option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-mono text-slate-500">
                  Tiêu đề bài viết (Thẻ H1 &amp; SEO Title) *
                </label>
                <span className="font-mono text-[11px] text-slate-500">
                  {seoTitle.length} / 65 ký tự
                </span>
              </div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Nhập tiêu đề hấp dẫn có chứa từ khóa chính..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brandRed"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-mono text-slate-500">
                  Mô tả ngắn hiển thị trên Google (Meta Description) *
                </label>
                <span className="font-mono text-[11px] text-slate-500">
                  {seoMeta.length} / 160 ký tự
                </span>
              </div>
              <textarea
                rows={2}
                value={seoMeta}
                onChange={(e) => setSeoMeta(e.target.value)}
                placeholder="Tóm tắt nội dung bài viết có chứa từ khóa chính..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-brandRed"
              />
            </div>

            {/* Long-form Telemetry Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-700">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  <strong className="text-slate-900">{seoEval.wordCount}</strong>{" "}
                  từ
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-brandRed" />~
                  {seoEval.readingTimeMin} phút đọc
                </span>
                <span>
                  Mật độ KW:{" "}
                  <strong
                    className={
                      seoEval.keywordDensity >= 0.4 &&
                      seoEval.keywordDensity <= 3.5
                        ? "text-emerald-700"
                        : "text-amber-700"
                    }
                  >
                    {seoEval.keywordDensity}%
                  </strong>
                </span>
                <span>
                  Heading: <strong>{seoEval.h2Count} H2</strong> /{" "}
                  <strong>{seoEval.h3Count} H3</strong>
                </span>
              </div>

              {/* Editor Mode Switcher */}
              <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200">
                {(
                  [
                    { id: "write", label: "Soạn thảo" },
                    { id: "split", label: "Song song" },
                    { id: "preview", label: "Xem trước" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEditorMode(m.id)}
                    className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
                      editorMode === m.id
                        ? "bg-brandRed text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Formatting Toolbar & Long-form Templates */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => insertSEOTag("\n## ", "\n")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700"
                >
                  + H2
                </button>
                <button
                  type="button"
                  onClick={() => insertSEOTag("\n### ", "\n")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700"
                >
                  + H3
                </button>
                <button
                  type="button"
                  onClick={() => insertSEOTag("**", "**")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700 font-bold"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => insertSEOTag("*", "*")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700 italic"
                >
                  I
                </button>
                <button
                  type="button"
                  onClick={() => insertSEOTag("\n- **Ý chính:** ", "")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700"
                >
                  Danh sách
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insertSEOTag(
                      "\n| Tiêu chí | Gói A | Gói B |\n| --- | --- | --- |\n| Thời gian | 24h–48h | 2 tuần |\n| Chi phí | 2.9 Tr | 15 Tr |\n",
                      ""
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700 inline-flex items-center gap-1"
                >
                  <Table2 className="w-3 h-3" /> Bảng
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insertSEOTag(
                      "\n![Mô tả ảnh chuẩn SEO](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200)\n",
                      ""
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700 inline-flex items-center gap-1"
                >
                  <ImageIcon className="w-3 h-3" /> Ảnh
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insertSEOTag(
                      "\n## Câu hỏi thường gặp (FAQ)\n### Câu hỏi phổ biến nhất?\nCâu trả lời ngắn gọn, súc tích.\n",
                      ""
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brandRed hover:text-white text-[11px] font-mono text-slate-700 inline-flex items-center gap-1"
                >
                  <HelpCircle className="w-3 h-3" /> FAQ
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insertSEOTag(
                      "\n> Liên hệ DEMITECH ngay hôm nay để nhận ưu đãi làm Web nhanh 24h–48h chỉ từ 2.9 Triệu.\n",
                      ""
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-red-50 border border-brandRed/30 hover:bg-brandRed hover:text-white text-[11px] font-mono text-brandRed"
                >
                  + Chèn CTA
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase inline-flex items-center gap-1 mr-1">
                  <FileCode2 className="w-3 h-3" /> Chèn khung bài dài:
                </span>
                {longFormTemplates.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => appendTemplate(tpl.snippet, tpl.label)}
                    className="px-2.5 py-0.5 rounded-full bg-white hover:bg-red-50 border border-slate-200 hover:border-brandRed/40 text-[10px] font-medium text-slate-600 hover:text-brandRed transition-colors"
                  >
                    + {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Editor / Split / Live Preview Area */}
            <div
              className={`grid gap-4 ${
                editorMode === "split" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {(editorMode === "write" || editorMode === "split") && (
                <textarea
                  ref={bodyRef}
                  rows={focusMode ? 24 : 18}
                  value={seoBody}
                  onChange={(e) => setSeoBody(e.target.value)}
                  placeholder="Viết bài dài chuẩn SEO tại đây (hỗ trợ ## H2, ### H3, **in đậm**, *in nghiêng*, - danh sách, | bảng |, > CTA)..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:border-brandRed font-sans resize-y min-h-[380px]"
                />
              )}

              {(editorMode === "preview" || editorMode === "split") && (
                <div className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 overflow-y-auto max-h-[680px] min-h-[380px]">
                  <div className="font-mono text-[10px] uppercase text-slate-400 mb-3 pb-2 border-b border-slate-100">
                    XEM TRƯỚC NỘI DUNG (GIỐNG TRÊN BLOG)
                  </div>
                  <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
                    {seoTitle || "Tiêu đề bài viết"}
                  </h1>
                  <div
                    className="text-sm text-slate-700 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: formatMarkdownBody(seoBody),
                    }}
                  />
                </div>
              )}
            </div>

            {/* Save Actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={savingPost}
                onClick={() => saveOrPublishArticle("DRAFT")}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700"
              >
                Lưu bản nháp
              </button>
              <button
                type="button"
                disabled={savingPost}
                onClick={() => saveOrPublishArticle("PUBLISHED")}
                className="btn-glow px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Xuất bản lên Blog ngay</span>
              </button>
            </div>
          </div>

          {/* Right Sidebar: Outline + Live 10-Point SEO Score + Google SERP */}
          <div
            className={`${
              focusMode ? "lg:col-span-3" : "lg:col-span-4"
            } space-y-5 lg:sticky lg:top-24`}
          >
            {/* Live Article Outline (Mục lục tự động) */}
            <div className="glass-card rounded-3xl p-5 border border-slate-200">
              <div className="font-mono text-xs text-slate-500 uppercase mb-2.5 flex items-center justify-between">
                <span>MỤC LỤC BÀI VIẾT</span>
                <span className="text-brandRed font-bold">
                  {seoEval.headings.length} mục
                </span>
              </div>
              {seoEval.headings.length === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  Thêm thẻ <code>## H2</code> hoặc <code>### H3</code> để tự
                  động tạo mục lục bài viết dài.
                </p>
              ) : (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs">
                  {seoEval.headings.map((h, i) => (
                    <li
                      key={`${h.anchor}-${i}`}
                      className={
                        h.level === 3
                          ? "pl-4 text-slate-500 truncate"
                          : "font-semibold text-slate-800 truncate"
                      }
                    >
                      {h.level === 2 ? "H2 • " : "H3 – "}
                      {h.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 10-Point Live SEO Score Card */}
            <div className="glass-card rounded-3xl p-5 border border-brandRed/25">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="font-mono text-[11px] text-brandRed uppercase font-semibold">
                    CHẤM ĐIỂM CHUẨN SEO LIVE
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    10 tiêu chí Google &amp; AI
                  </h3>
                </div>
                <div className="text-right">
                  <span
                    className={`font-display text-3xl font-bold ${
                      seoEval.score >= 80
                        ? "text-emerald-600"
                        : seoEval.score >= 50
                        ? "text-amber-600"
                        : "text-brandRed"
                    }`}
                  >
                    {seoEval.score}
                  </span>
                  <span className="font-mono text-xs text-slate-500">/100</span>
                </div>
              </div>

              <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden mb-4">
                <div
                  className="h-full bg-gradient-to-r from-brandRed via-amber-400 to-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${seoEval.score}%` }}
                />
              </div>

              <ul className="space-y-2 text-[11px] sm:text-xs">
                {seoEval.checks.map((c) => (
                  <li
                    key={c.text}
                    className={`flex items-start gap-2 ${
                      c.pass ? "text-slate-800" : "text-slate-400"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                        c.pass
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-300"
                          : "bg-slate-100 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {c.pass ? "✓" : "!"}
                    </span>
                    <span>{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Google SERP Preview */}
            <div className="glass-card rounded-3xl p-5">
              <div className="font-mono text-[11px] text-slate-500 uppercase mb-2.5 flex items-center justify-between">
                <span>XEM TRƯỚC GOOGLE</span>
                <span className="text-brandRed">SERP</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-zinc-900 space-y-1 shadow-sm">
                <div className="flex items-center gap-2 text-xs text-zinc-600">
                  <span className="w-5 h-5 rounded-full bg-brandRed text-white font-bold flex items-center justify-center text-[10px]">
                    D
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-zinc-800 leading-none">
                      DEMITECH
                    </div>
                    <div className="text-[11px] text-zinc-500 truncate">
                      https://demitech.vn/blog/
                      {slugifyVN(seoKeyword || seoTitle || "bai-viet-moi")}
                    </div>
                  </div>
                </div>
                <div className="text-sm sm:text-base font-medium text-[#1a0dab] hover:underline leading-snug pt-1">
                  {seoTitle || "Tiêu đề bài viết chuẩn SEO trên Google"}
                </div>
                <div className="text-xs text-[#4d5156] leading-relaxed line-clamp-3">
                  {seoMeta ||
                    "Nhập mô tả Meta Description để xem trước hiển thị trên trang kết quả tìm kiếm Google..."}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: POSTS LIST */}
      {activeTab === "posts-list" && (
        <div className="glass-card rounded-3xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Danh sách Bài viết trên hệ thống
              </h2>
              <p className="text-xs text-slate-500">
                Quản lý toàn bộ bài viết chuẩn SEO, chỉnh sửa nội dung hoặc kiểm
                tra hiển thị thực tế.
              </p>
            </div>
            <button
              onClick={() => {
                resetSEOEditor();
                setActiveTab("seo-writer");
              }}
              className="btn-glow px-4 py-2.5 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 self-start"
            >
              <Plus className="w-4 h-4" />
              <span>Soạn bài viết mới</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 font-mono text-[11px] text-slate-500 uppercase">
                  <th className="py-3 px-3">Tiêu đề bài viết</th>
                  <th className="py-3 px-3">Từ khóa chính</th>
                  <th className="py-3 px-3">Điểm SEO</th>
                  <th className="py-3 px-3">Trạng thái</th>
                  <th className="py-3 px-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {posts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-slate-900 line-clamp-1">
                        {post.title}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                        {post.category} &bull; {post.publishedDate} &bull;{" "}
                        {post.body.split(/\s+/).filter(Boolean).length} từ
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-xs text-brandRed">
                      {post.keyword}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${
                          post.seoScore >= 80
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {post.seoScore}/100
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-full ${
                          post.status === "PUBLISHED"
                            ? "bg-red-50 text-brandRed border border-brandRed/30 font-semibold"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {post.status === "PUBLISHED"
                          ? "Đã xuất bản"
                          : "Bản nháp"}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right space-x-1.5 whitespace-nowrap">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-block px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-slate-800"
                      >
                        Xem
                      </Link>
                      <button
                        onClick={() => editArticleInStudio(post)}
                        className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-brandRed text-xs text-brandRed hover:text-white transition-colors"
                      >
                        Sửa SEO
                      </button>
                      <button
                        onClick={() => deleteArticle(post.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-red-600 text-xs text-slate-500 hover:text-white transition-colors"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
