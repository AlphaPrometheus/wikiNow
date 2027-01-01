"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import { Terminal, Calendar, User, ArrowUpRight } from "lucide-react";
import { TacticalCard } from "@/components/ui/tactical-card";
import { TacticalButton } from "@/components/ui/tactical-button";

const PATCH_MARKDOWN = `
### CẬP NHẬT CÂN BẰNG // PATCH v2.4.8

Bản vá tập trung tinh chỉnh độ giật tầm xa của nhóm **Rail Carbine** và tối ưu ánh sáng tại khu vực **Site B - Neo Kowloon**.

- **VX-9 Phantom:** Giảm độ giật ngang ở 6 viên đầu thêm \`12%\`, giữ nguyên sát thương đầu \`136 DMG\`.
- **KR-47 Vanguard:** Tăng tốc độ thay đạn từ \`2.40s\` xuống \`2.25s\`.
- **Đặc vụ Specter:** Thời gian hồi chiêu *Tàng Hình Nhiệt* tăng từ \`18s\` lên \`22s\`.
- **Hệ thống Anti-Cheat:** Nâng cấp xác thực gói tin đạn đạo phía máy chủ Django/Telemetry.
`;

export function DevlogSection() {
  return (
    <section id="devlog" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
            // DEVLOG &amp; PATCH NOTES
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider text-[#e6edf3] sm:text-3xl">
            Nhật Ký Chiến Trường Mới Nhất
          </h2>
        </div>
        <span className="font-mono text-xs text-[#7c8ea6]">
          RENDERED VIA REACT-MARKDOWN
        </span>
      </div>

      <TacticalCard accent="amber" chamfer="lg" className="p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2a3a] pb-4 font-mono text-xs text-[#7c8ea6]">
          <div className="flex items-center gap-2 text-[#ff4d00]">
            <Terminal className="h-4 w-4" />
            <span className="font-bold">DISPATCH_2.4.8.MD</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#00e5ff]" />
              DEV TEAM // THE ACE
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#00e5ff]" />
              29/12/2026
            </span>
          </div>
        </div>

        <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[#b7c4d6] [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:uppercase [&_h3]:tracking-wider [&_h3]:text-[#e6edf3] [&_h3]:mb-3 [&_ul]:mt-3 [&_ul]:space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-[#e6edf3] [&_em]:text-[#00e5ff] [&_code]:bg-[#07090d] [&_code]:border [&_code]:border-[#1e2a3a] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-[#00e5ff]">
          <ReactMarkdown>{PATCH_MARKDOWN}</ReactMarkdown>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#1e2a3a] pt-4">
          <TacticalButton variant="outline" size="sm" asChild>
            <a href="/devlog">
              Xem Toàn Bộ Devlog &amp; Bình Luận
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </TacticalButton>
        </div>
      </TacticalCard>
    </section>
  );
}
