"use client";

import React, { useState } from "react";
import { Crosshair, Zap, Gauge, Shield } from "lucide-react";
import { TacticalCard } from "@/components/ui/tactical-card";

interface WeaponSpec {
  id: string;
  code: string;
  name: string;
  category: string;
  tier: string;
  summary: string;
  metrics: {
    damage: number;
    fireRate: number;
    stability: number;
    penetration: number;
  };
  raw: {
    rpm: string;
    headshot: string;
    reload: string;
    caliber: string;
  };
}

const WEAPONS: WeaponSpec[] = [
  {
    id: "vx9",
    code: "WPN-001",
    name: "VX-9 PHANTOM",
    category: "RAIL CARBINE // ASSAULT",
    tier: "META S-TIER",
    summary:
      "Súng trường xung kích chủ lực của đội Phantom. Độ giật ngang cực thấp ở 10 viên đầu, tối ưu cho giao tranh tầm trung.",
    metrics: {
      damage: 78,
      fireRate: 84,
      stability: 88,
      penetration: 74,
    },
    raw: {
      rpm: "750 RPM",
      headshot: "136 DMG",
      reload: "1.85s",
      caliber: "6.8mm RAIL",
    },
  },
  {
    id: "kr47",
    code: "WPN-014",
    name: "KR-47 VANGUARD",
    category: "HEAVY RIFLE // BREACHER",
    tier: "TIER A+",
    summary:
      "Hỏa lực xuyên giáp hạng nặng với sát thương cơ bản cao, có khả năng hạ gục mục tiêu giáp cấp 3 chỉ với 1 viên vào đầu.",
    metrics: {
      damage: 92,
      fireRate: 62,
      stability: 64,
      penetration: 90,
    },
    raw: {
      rpm: "600 RPM",
      headshot: "160 DMG",
      reload: "2.25s",
      caliber: "7.62mm AP",
    },
  },
  {
    id: "sr02",
    code: "WPN-029",
    name: "SR-02 ECLIPSE",
    category: "TACTICAL SNIPER // RECON",
    tier: "META S-TIER",
    summary:
      "Súng bắn tỉa bán tự động trang bị ống ngắm nhiệt. Tốc độ mở ngắm nhanh, thích hợp giữ góc hẹp và phản công.",
    metrics: {
      damage: 98,
      fireRate: 34,
      stability: 79,
      penetration: 96,
    },
    raw: {
      rpm: "48 RPM",
      headshot: "255 DMG",
      reload: "2.60s",
      caliber: ".338 MAGNUM",
    },
  },
];

export function FeaturedWeapon() {
  const [selectedId, setSelectedId] = useState<string>("vx9");
  const active = WEAPONS.find((w) => w.id === selectedId) ?? WEAPONS[0];

  const statRows = [
    { label: "SÁT THƯƠNG", value: active.metrics.damage, icon: Crosshair },
    { label: "TỐC ĐỘ BẮN", value: active.metrics.fireRate, icon: Zap },
    { label: "ĐỘ ỔN ĐỊNH", value: active.metrics.stability, icon: Gauge },
    { label: "XUYÊN GIÁP", value: active.metrics.penetration, icon: Shield },
  ];

  return (
    <section
      id="arsenal"
      className="border-y border-[#1e2a3a] bg-[#0a0e15]/80 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff4d00]">
              // BALLISTIC TELEMETRY
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider text-[#e6edf3] sm:text-3xl">
              Thông Số Vũ Khí Tiêu Biểu
            </h2>
          </div>

          {/* Angular Weapon Selector */}
          <div className="flex flex-wrap gap-2">
            {WEAPONS.map((wpn) => (
              <button
                key={wpn.id}
                type="button"
                onClick={() => setSelectedId(wpn.id)}
                className={`border px-4 py-2 font-display text-xs font-bold uppercase tracking-widest transition-all clip-chamfer-sm cursor-pointer ${
                  selectedId === wpn.id
                    ? "border-[#00e5ff] bg-[#00e5ff] text-[#07090d]"
                    : "border-[#1e2a3a] bg-[#0d121a] text-[#9fb0c7] hover:border-[#00e5ff]/50 hover:text-[#e6edf3]"
                }`}
              >
                {wpn.name}
              </button>
            ))}
          </div>
        </div>

        <TacticalCard chamfer="lg" className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#00e5ff]">
                  {active.code} // {active.category}
                </span>
                <span className="border border-[#ff4d00]/50 bg-[#ff4d00]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#ff4d00] clip-chamfer-sm">
                  {active.tier}
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold uppercase tracking-wider text-[#e6edf3]">
                {active.name}
              </h3>

              <p className="text-sm leading-relaxed text-[#9fb0c7]">
                {active.summary}
              </p>

              {/* Raw Specs Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  { k: "NHỊP BẮN", v: active.raw.rpm },
                  { k: "HEADSHOT", v: active.raw.headshot },
                  { k: "THAY ĐẠN", v: active.raw.reload },
                  { k: "CỠ ĐẠN", v: active.raw.caliber },
                ].map((spec) => (
                  <div
                    key={spec.k}
                    className="border border-[#1e2a3a] bg-[#07090d] px-3.5 py-2.5 clip-chamfer-sm"
                  >
                    <div className="font-mono text-[10px] text-[#6d7f97]">
                      {spec.k}
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-[#e6edf3]">
                      {spec.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Angular Progress Bars */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5 border-t border-[#1e2a3a] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              {statRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="flex items-center gap-2 text-[#9fb0c7]">
                        <Icon className="h-3.5 w-3.5 text-[#00e5ff]" />
                        {row.label}
                      </span>
                      <span className="font-bold text-[#00e5ff]">
                        {row.value} / 100
                      </span>
                    </div>
                    <div className="h-3 w-full bg-[#07090d] border border-[#1e2a3a] p-0.5 clip-chamfer-sm">
                      <div
                        className="h-full bg-gradient-to-r from-[#00e5ff] to-[#ff4d00] transition-all duration-500 clip-chamfer-sm"
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TacticalCard>
      </div>
    </section>
  );
}
