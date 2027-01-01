"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, GitCommit, Layers, Wrench } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { TacticalButton } from "@/components/ui/tactical-button";
import {
  fetchFirearmDetail,
  fetchFirearmHistory,
  fetchPatches,
} from "@/lib/arsenal-api";

export default function FirearmDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const [selectedPatch, setSelectedPatch] = useState<string>("");

  const patchesQuery = useQuery({
    queryKey: ["v1", "patches"],
    queryFn: fetchPatches,
  });

  const detailQuery = useQuery({
    queryKey: ["v1", "firearm-detail", slug, selectedPatch],
    queryFn: () => fetchFirearmDetail(slug, selectedPatch || undefined),
    enabled: Boolean(slug),
  });

  const historyQuery = useQuery({
    queryKey: ["v1", "firearm-history", slug],
    queryFn: () => fetchFirearmHistory(slug),
    enabled: Boolean(slug),
  });

  const firearm = detailQuery.data;
  const revisions = historyQuery.data?.revisions ?? [];

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2a3a] pb-4">
          <Link
            href="/gunsmith"
            className="flex items-center gap-2 font-mono text-xs text-[#00e5ff] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>QUAY LẠI GUNSMITH LAB</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#7c8ea6]">PHIÊN BẢN:</span>
            <select
              value={selectedPatch}
              onChange={(e) => setSelectedPatch(e.target.value)}
              className="border border-[#1e2a3a] bg-[#0d121a] px-3 py-1.5 font-mono text-xs text-[#00e5ff]"
            >
              <option value="">LIVE HIỆN HÀNH</option>
              {(patchesQuery.data ?? []).map((p) => (
                <option key={p.id} value={p.version}>
                  {p.version} ({p.channel})
                </option>
              ))}
            </select>
            <Link href="/gunsmith">
              <TacticalButton size="sm" variant="amber">
                <Wrench className="h-3.5 w-3.5" />
                ĐỘ SÚNG NÀY
              </TacticalButton>
            </Link>
          </div>
        </div>

        {detailQuery.isLoading && (
          <div className="h-64 animate-pulse border border-[#1e2a3a] bg-[#0d121a] clip-chamfer" />
        )}

        {firearm && (
          <div className="space-y-6">
            {/* Header Card */}
            <TacticalCard accent="cyan" className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#7c8ea6]">
                    <span className="text-[#ff4d00] font-bold">{firearm.category}</span>
                    <span>•</span>
                    <span>{firearm.caliber.code}</span>
                    <span>•</span>
                    <span>{firearm.equip_slot}</span>
                    {firearm.faction && (
                      <>
                        <span>•</span>
                        <span style={{ color: firearm.faction.theme_color }}>
                          [{firearm.faction.tag}] {firearm.faction.name}
                        </span>
                      </>
                    )}
                  </div>
                  <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-wider">
                    {firearm.name}
                  </h1>
                  {firearm.short_description && (
                    <p className="mt-2 max-w-2xl text-sm text-[#9fb0c7]">
                      {firearm.short_description}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2 border border-[#1e2a3a] bg-[#07090d] px-3 py-2 clip-chamfer-sm">
                    <Layers className="h-3.5 w-3.5 text-[#00e5ff]" />
                    <span>CHẤT LƯỢNG:</span>
                    <span style={{ color: firearm.base_quality.color_hex }} className="font-bold">
                      {firearm.base_quality.label}
                    </span>
                    <span>→</span>
                    <span style={{ color: firearm.max_quality.color_hex }} className="font-bold">
                      {firearm.max_quality.label}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#7c8ea6]">
                    CHẾ ĐỘ BẮN: {firearm.fire_modes.join(" / ")} • BĂNG ĐẠN: {firearm.mag_capacity}V
                  </div>
                </div>
              </div>
            </TacticalCard>

            {/* Stats & Damage Falloff */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <TacticalCard accent="cyan" className="p-5 lg:col-span-7">
                <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                  16 Chỉ Số Chiến Đấu Gốc
                </h2>
                <div className="grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-3">
                  {[
                    ["Sát thương gốc", `${firearm.stats.base_damage} HP`],
                    ["Số bi / phát", `${firearm.stats.pellet_count}`],
                    ["Tốc độ bắn", `${firearm.stats.rpm} RPM`],
                    ["Sơ tốc đầu nòng", `${firearm.stats.muzzle_velocity} m/s`],
                    ["ADS Spread", `${firearm.stats.ads_spread} MOA`],
                    ["Hipfire Spread", `${firearm.stats.hipfire_spread}°`],
                    ["Giật dọc", `${firearm.stats.recoil_vertical}`],
                    ["Giật ngang", `${firearm.stats.recoil_horizontal}`],
                    ["Thời gian ADS", `${firearm.stats.ads_time_ms} ms`],
                    ["Rút súng", `${firearm.stats.swap_time_ms} ms`],
                    ["Thay đạn Tactic", `${firearm.stats.reload_tactical_s} s`],
                    ["Thay đạn cạn", `${firearm.stats.reload_empty_s} s`],
                    ["Tốc độ chạy", `${firearm.stats.move_speed_pct}%`],
                    ["Khối lượng", `${firearm.stats.weight_kg} kg`],
                    ["Tiếng súng", `${firearm.stats.sound_radius_m} m`],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex flex-col border border-[#1e2a3a] bg-[#07090d] px-3 py-2"
                    >
                      <span className="text-[10px] text-[#7c8ea6]">{k}</span>
                      <span className="mt-0.5 font-bold text-[#e6edf3]">{v}</span>
                    </div>
                  ))}
                </div>
              </TacticalCard>

              <TacticalCard accent="amber" className="p-5 lg:col-span-5">
                <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#ff4d00]">
                  Đường Cong Giảm Sát Thương (Linear Falloff)
                </h2>
                <div className="space-y-3">
                  {firearm.damage_falloffs.map((pt) => {
                    const mult = Number(pt.damage_multiplier);
                    const dmg = (Number(firearm.stats.base_damage) * mult).toFixed(1);
                    const widthPct = Math.min(100, Math.round(mult * 100));
                    return (
                      <div key={pt.distance_m} className="font-mono text-xs">
                        <div className="mb-1 flex justify-between">
                          <span className="text-[#9fb0c7]">{pt.distance_m} m</span>
                          <span className="text-[#e6edf3]">
                            {dmg} HP <span className="text-[#00e5ff]">(x{mult.toFixed(2)})</span>
                          </span>
                        </div>
                        <div className="h-2.5 w-full bg-[#07090d] border border-[#1e2a3a]">
                          <div
                            className="h-full bg-[#ff4d00]"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TacticalCard>
            </div>

            {/* Balance History Timeline */}
            <TacticalCard accent="cyan" className="p-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                <GitCommit className="h-4 w-4" />
                <span>Lịch Sử Cân Bằng Theo Bản Vá (Git For Wiki)</span>
              </div>

              {revisions.length === 0 ? (
                <p className="font-mono text-xs text-[#7c8ea6]">
                  Chưa có lịch sử chỉnh sửa nào được ghi nhận cho vũ khí này.
                </p>
              ) : (
                <div className="space-y-4">
                  {revisions.map((rev) => (
                    <div
                      key={rev.id}
                      className="border border-[#1e2a3a] bg-[#07090d] p-4 clip-chamfer-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="font-bold text-[#00e5ff]">{rev.patch_version}</span>
                        <span className="border border-[#1e2a3a] px-2 py-0.5 text-[10px] text-[#ff4d00]">
                          {rev.change_type}
                        </span>
                      </div>
                      {rev.dev_note && (
                        <p className="mt-1.5 text-xs text-[#9fb0c7]">{rev.dev_note}</p>
                      )}
                      {rev.diffs.length > 0 && (
                        <div className="mt-3 space-y-1 font-mono text-[11px]">
                          {rev.diffs.map((d) => {
                            const color =
                              d.impact === "BUFF"
                                ? "text-[#22c55e]"
                                : d.impact === "NERF"
                                  ? "text-[#ff2a54]"
                                  : "text-[#9fb0c7]";
                            return (
                              <div key={d.id} className={`flex flex-wrap gap-2 ${color}`}>
                                <span className="font-bold">[{d.impact}]</span>
                                <span>{d.field_path}:</span>
                                <span>
                                  {JSON.stringify(d.old_value)} → {JSON.stringify(d.new_value)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </TacticalCard>
          </div>
        )}
      </div>
    </TacticalShell>
  );
}
