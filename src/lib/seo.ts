export function slugifyVN(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export interface SEOCheckItem {
  pass: boolean;
  text: string;
}

export interface HeadingOutlineItem {
  level: 2 | 3;
  text: string;
  anchor: string;
}

export interface SEOResult {
  score: number;
  checks: SEOCheckItem[];
  wordCount: number;
  readingTimeMin: number;
  keywordDensity: number;
  h2Count: number;
  h3Count: number;
  headings: HeadingOutlineItem[];
}

export function extractHeadings(body: string): HeadingOutlineItem[] {
  const lines = body.split(/\r?\n/);
  const result: HeadingOutlineItem[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4).trim();
      if (text) result.push({ level: 3, text, anchor: slugifyVN(text) });
    } else if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3).trim();
      if (text) result.push({ level: 2, text, anchor: slugifyVN(text) });
    }
  }
  return result;
}

export function evaluateSEO(
  keyword: string,
  title: string,
  metaDescription: string,
  body: string
): SEOResult {
  const kw = keyword.trim().toLowerCase();
  const t = title.trim();
  const m = metaDescription.trim();
  const b = body.trim();

  const words = b ? b.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const readingTimeMin = Math.max(1, Math.ceil(wordCount / 220));
  const first100Words = words.slice(0, 100).join(" ").toLowerCase();

  let kwOccurrences = 0;
  if (kw.length > 0 && b.length > 0) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = b.toLowerCase().match(new RegExp(escaped, "g"));
    kwOccurrences = matches ? matches.length : 0;
  }
  const kwWordCount = kw ? kw.split(/\s+/).filter(Boolean).length : 1;
  const keywordDensity =
    wordCount > 0
      ? Math.round(((kwOccurrences * kwWordCount) / wordCount) * 1000) / 10
      : 0;

  const headings = extractHeadings(b);
  const h2Count = headings.filter((h) => h.level === 2).length;
  const h3Count = headings.filter((h) => h.level === 3).length;
  const hasFAQ =
    /faq|câu hỏi thường gặp|hỏi đáp/i.test(b) ||
    headings.some((h) => /câu hỏi|faq/i.test(h.text));
  const hasCTA =
    b.includes("> ") || /liên hệ|đăng ký|nhận báo giá|tư vấn/i.test(b);
  const hasStructure = b.includes("- ") || b.includes("| ");

  const checks: SEOCheckItem[] = [
    {
      pass: kw.length > 0 && t.toLowerCase().includes(kw),
      text: "Từ khóa chính xuất hiện trong Tiêu đề (H1)",
    },
    {
      pass: t.length >= 35 && t.length <= 75,
      text: `Độ dài tiêu đề chuẩn SEO (${t.length}/65 ký tự)`,
    },
    {
      pass: kw.length > 0 && m.toLowerCase().includes(kw),
      text: "Từ khóa chính xuất hiện trong Meta Description",
    },
    {
      pass: m.length >= 100 && m.length <= 165,
      text: `Độ dài Meta Description tối ưu (${m.length}/160 ký tự)`,
    },
    {
      pass: kw.length > 0 && first100Words.includes(kw),
      text: "Từ khóa xuất hiện ngay trong 100 từ đầu",
    },
    {
      pass: h2Count >= 2,
      text: `Cấu trúc Heading tốt (${h2Count} thẻ H2, ${h3Count} thẻ H3)`,
    },
    {
      pass: wordCount >= 300,
      text:
        wordCount >= 800
          ? `Bài viết dài chuyên sâu (${wordCount} từ — Rất tốt)`
          : `Độ dài nội dung (${wordCount} từ — Khuyến nghị ≥ 800 từ cho bài Pillar)`,
    },
    {
      pass: kw.length > 0 && keywordDensity >= 0.4 && keywordDensity <= 3.5,
      text: `Mật độ từ khóa tự nhiên (${keywordDensity}% — Chuẩn 0.5–2.5%)`,
    },
    {
      pass: hasStructure,
      text: "Có danh sách hoặc bảng so sánh dễ đọc lướt",
    },
    {
      pass: hasFAQ && hasCTA,
      text: "Có mục Câu hỏi thường gặp (FAQ) và khối kêu gọi (CTA)",
    },
  ];

  const passedCount = checks.filter((c) => c.pass).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return {
    score,
    checks,
    wordCount,
    readingTimeMin,
    keywordDensity,
    h2Count,
    h3Count,
    headings,
  };
}

function formatInlineMarkdown(text: string): string {
  return text
    .replace(
      /!\[([^\]]*)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
      '<img src="$2" alt="$1" class="rounded-2xl border border-slate-200 my-4 max-w-full h-auto shadow-sm" loading="lazy" />'
    )
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
      '<a href="$2" class="text-brandRed font-semibold hover:underline" target="_blank" rel="noopener noreferrer">$1</a>'
    )
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 font-semibold">$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>')
    .replace(
      /`([^`]+)`/g,
      '<code class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[0.85em] text-brandRed">$1</code>'
    );
}

export function formatMarkdownBody(body: string): string {
  const safe = body
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const lines = safe.split(/\r?\n/);
  const html: string[] = [];
  let inList = false;
  let inTable = false;
  let tableHeaderDone = false;

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  const closeTable = () => {
    if (inTable) {
      html.push("</tbody></table></div>");
      inTable = false;
      tableHeaderDone = false;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      closeList();
      closeTable();
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line)) {
      closeList();
      closeTable();
      html.push('<hr class="my-6 border-slate-200" />');
      continue;
    }

    // Markdown table rows
    if (line.startsWith("|") && line.endsWith("|")) {
      closeList();
      const cells = line
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());

      // Separator row (| --- | --- |)
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        continue;
      }

      if (!inTable) {
        html.push(
          '<div class="overflow-x-auto my-5 rounded-2xl border border-slate-200"><table class="w-full text-left border-collapse text-xs sm:text-sm">'
        );
        html.push(
          `<thead class="bg-slate-50 border-b border-slate-200"><tr>${cells
            .map(
              (c) =>
                `<th class="px-4 py-3 font-display font-bold text-slate-900">${formatInlineMarkdown(
                  c
                )}</th>`
            )
            .join("")}</tr></thead><tbody class="divide-y divide-slate-200">`
        );
        inTable = true;
        tableHeaderDone = true;
      } else if (tableHeaderDone) {
        html.push(
          `<tr class="hover:bg-slate-50/70">${cells
            .map(
              (c) =>
                `<td class="px-4 py-2.5 text-slate-700">${formatInlineMarkdown(
                  c
                )}</td>`
            )
            .join("")}</tr>`
        );
      }
      continue;
    } else {
      closeTable();
    }

    // Headings
    if (line.startsWith("### ")) {
      closeList();
      const text = line.slice(4).trim();
      const id = slugifyVN(text);
      html.push(
        `<h3 id="${id}" class="font-display text-lg sm:text-xl font-bold text-brandRed pt-5 pb-1 scroll-mt-24">${formatInlineMarkdown(
          text
        )}</h3>`
      );
      continue;
    }
    if (line.startsWith("## ")) {
      closeList();
      const text = line.slice(3).trim();
      const id = slugifyVN(text);
      html.push(
        `<h2 id="${id}" class="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-6 pb-2 border-b border-slate-100 scroll-mt-24">${formatInlineMarkdown(
          text
        )}</h2>`
      );
      continue;
    }

    // Blockquote / CTA (already HTML-escaped as &gt; )
    if (line.startsWith("&gt; ")) {
      closeList();
      html.push(
        `<blockquote class="p-4 sm:p-5 rounded-2xl bg-red-50 border-l-4 border-brandRed text-slate-900 font-medium my-5 shadow-sm">${formatInlineMarkdown(
          line.slice(5).trim()
        )}</blockquote>`
      );
      continue;
    }

    // Unordered list
    if (line.startsWith("- ")) {
      if (!inList) {
        html.push('<ul class="space-y-1.5 my-3 pl-5 list-disc text-slate-700">');
        inList = true;
      }
      html.push(`<li>${formatInlineMarkdown(line.slice(2).trim())}</li>`);
      continue;
    }

    closeList();
    html.push(
      `<p class="my-3 text-slate-700 leading-relaxed">${formatInlineMarkdown(
        line
      )}</p>`
    );
  }

  closeList();
  closeTable();

  return html.join("\n");
}
