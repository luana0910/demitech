"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Cpu, Sparkles, X } from "lucide-react";
import { useScene3D } from "./Scene3DContext";

export function AIAdvisor({ showCopilot = true }: { showCopilot?: boolean }) {
  const router = useRouter();
  const { aiPromptRequest, clearAIPrompt } = useScene3D();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<string | null>(null);

  const sendQuery = useCallback(async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    setLoading(true);
    setReply(null);

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = await res.json();
      setReply(
        data.reply || "Vui lòng thử lại hoặc liên hệ trực tiếp DEMITECH."
      );
    } catch {
      setReply(
        "Kết nối tạm gián đoạn. Vui lòng mở Bảng dự toán hoặc để lại SĐT để chuyên viên DEMITECH hỗ trợ ngay."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (aiPromptRequest) {
      setOpen(true);
      setInput(aiPromptRequest);
      sendQuery(aiPromptRequest);
      clearAIPrompt();
    }
  }, [aiPromptRequest, clearAIPrompt, sendQuery]);

  if (!showCopilot) return null;

  const formatReplyHtml = (text: string) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900">$1</strong>')
      .replace(/\n/g, "<br />");
  };

  return (
    <>
      <button
        onClick={() => setOpen((p) => !p)}
        className="fixed bottom-6 left-6 z-50 btn-glow px-4 py-3 rounded-full text-xs sm:text-sm font-semibold text-white flex items-center gap-2.5 shadow-2xl"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
        <Sparkles className="w-4 h-4" />
        <span>Trợ lý Tư vấn DEMITECH</span>
      </button>

      {open && (
        <div className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-6 sm:w-[430px] z-50 glass-card rounded-3xl border border-brandRed/30 shadow-2xl overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-red-50 to-white border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brandRed/10 border border-brandRed/30 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-brandRed" />
              </div>
              <div>
                <div className="font-display font-bold text-sm text-slate-900">
                  DEMITECH AI Tư Vấn
                </div>
                <div className="font-mono text-[10px] text-slate-500">
                  Online • Tư vấn Web 24h–48h &amp; Marketing
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-[380px] overflow-y-auto bg-white">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Xin chào! Hãy nhập <strong>ngành nghề kinh doanh</strong> của bạn
              (VD:{" "}
              <em>
                Shop thời trang, Spa, Bất động sản, Nội thất, Công ty dịch
                vụ...
              </em>
              ), DEMITECH sẽ gợi ý gói <strong>Web nhanh 24h–48h</strong> và
              phương án <strong>Marketing ra đơn</strong> phù hợp nhất.
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                {
                  label: "+ Web 24h–48h cho Shop/Spa",
                  prompt:
                    "Tôi mới mở Shop / Spa, cần làm Web nhanh 24h-48h giá rẻ và chạy quảng cáo Facebook/TikTok",
                },
                {
                  label: "+ Bất động sản & Nội thất",
                  prompt:
                    "Tôi làm Bất động sản / Nội thất, cần Landing Page 48h và chạy Google Ads tìm khách",
                },
                {
                  label: "+ Web Doanh nghiệp & SEO",
                  prompt:
                    "Tôi làm Doanh nghiệp B2B, cần thiết kế Web chuyên nghiệp và SEO tổng thể",
                },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setInput(preset.prompt);
                    sendQuery(preset.prompt);
                  }}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-100 hover:bg-red-50 border border-slate-200 text-slate-700"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {(loading || reply) && (
              <div className="p-4 rounded-2xl bg-red-50/60 border border-brandRed/25 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
                {loading ? (
                  <div className="flex items-center gap-2 text-brandRed font-mono text-xs">
                    <span className="w-2 h-2 rounded-full bg-brandRed animate-ping" />
                    Đang phân tích giải pháp Web &amp; Marketing...
                  </div>
                ) : (
                  <>
                    <div
                      className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: formatReplyHtml(reply || ""),
                      }}
                    />
                    <div className="pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          router.push("/bao-gia");
                        }}
                        className="text-xs font-semibold text-brandRed hover:underline"
                      >
                        &rarr; Mở công cụ dự toán ngân sách &amp; thời gian
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="p-3 border-t border-slate-200 bg-slate-50 flex gap-2"
          >
            <input
              type="text"
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập lĩnh vực hoặc nhu cầu của bạn..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandRed"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-glow px-4 py-2.5 rounded-xl text-xs font-semibold text-white shrink-0 disabled:opacity-60"
            >
              Gợi ý
            </button>
          </form>
        </div>
      )}
    </>
  );
}
