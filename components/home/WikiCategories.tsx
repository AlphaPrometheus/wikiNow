import React from "react";
import { Crosshair, Map, Shield, Cpu, ArrowUpRight } from "lucide-react";
import { TacticalCard } from "@/components/ui/tactical-card";

const WIKI_MODULES = [
  {
    code: "MOD-01",
    title: "Kho Vũ Khí & Gunsmith",
    description:
      "Thông số sát thương theo khoảng cách, tốc độ bắn (RPM), độ xuyên giáp và độ súng TTK trực tiếp.",
    count: "GUNSMITH LAB",
    accent: "cyan" as const,
    icon: Crosshair,
    href: "/gunsmith",
  },
  {
    code: "MOD-02",
    title: "Hồ Sơ Đặc Vụ (Operators)",
    description:
      "Phân tích bộ kỹ năng chủ động, nội tại, vai trò đội hình và cách khắc chế theo từng meta.",
    count: "28 ĐẶC VỤ",
    accent: "amber" as const,
    icon: Shield,
    href: "/operators",
  },
  {
    code: "MOD-03",
    title: "Bản Đồ & Callout",
    description:
      "Sơ đồ chiến thuật 2D/3D, vị trí đặt bom, góc kê tâm (angle) và điểm ném lựu đạn chuẩn xác.",
    count: "12 BẢN ĐỒ",
    accent: "cyan" as const,
    icon: Map,
    href: "/maps",
  },
  {
    code: "MOD-04",
    title: "Cơ Chế & Kinh Tế Trận",
    description:
      "Công thức tính sát thương giáp, hệ thống mua trang bị (Eco/Force Buy) và bảng xếp hạng Rank.",
    count: "36 HƯỚNG DẪN",
    accent: "crimson" as const,
    icon: Cpu,
    href: "/devlog",
  },
];

export function WikiCategories() {
  return (
    <section id="wiki-db" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
            // DATABASE MODULES
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider text-[#e6edf3] sm:text-3xl">
            Cơ Sở Dữ Liệu Chiến Thuật
          </h2>
        </div>
        <p className="font-mono text-xs text-[#7c8ea6]">
          CHỌN PHÂN HỆ ĐỂ TRA CỨU THÔNG SỐ
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WIKI_MODULES.map((mod) => {
          const Icon = mod.icon;
          const badgeColor =
            mod.accent === "amber"
              ? "text-[#ff4d00] border-[#ff4d00]/40 bg-[#ff4d00]/10"
              : mod.accent === "crimson"
                ? "text-[#ff2a54] border-[#ff2a54]/40 bg-[#ff2a54]/10"
                : "text-[#00e5ff] border-[#00e5ff]/40 bg-[#00e5ff]/10";

          return (
            <a key={mod.code} href={mod.href} className="group block h-full">
              <TacticalCard
                accent={mod.accent}
                className="flex h-full flex-col justify-between p-5 transition-transform duration-200 group-hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest clip-chamfer-sm ${badgeColor}`}
                    >
                      {mod.code}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#55657d] transition-colors group-hover:text-[#00e5ff]" />
                  </div>

                  <div className="mt-4 flex h-11 w-11 items-center justify-center border border-[#1e2a3a] bg-[#07090d] clip-chamfer-sm">
                    <Icon className="h-5 w-5 text-[#00e5ff]" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-[#e6edf3] group-hover:text-[#00e5ff] transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8fa1b9]">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1e2a3a] pt-3 font-mono text-[11px] text-[#6d7f97]">
                  <span>TRẠNG THÁI: SẴN SÀNG</span>
                  <span className="font-bold text-[#e6edf3]">{mod.count}</span>
                </div>
              </TacticalCard>
            </a>
          );
        })}
      </div>
    </section>
  );
}
