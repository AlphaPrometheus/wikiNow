"use client";

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Scale } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { compareFirearms, fetchFirearms } from "@/lib/arsenal-api";

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [distanceM, setDistanceM] = useState<number>(25);
  const [armorTier, setArmorTier] = useState<number>(3);
  const [hitZone, setHitZone] = useState<"head" | "chest" | "stomach" | "limbs">("chest");

  const firearmsQuery = useQuery({
    queryKey: ["v1", "firearms"],
    queryFn: fetchFirearms,
  });

  useEffect(() => {
    const list = firearmsQuery.data ?? [];
    if (selectedIds.length === 0 && list.length >= 2) {
      setSelectedIds([list[0].id, list[1].id]);
    }
  }, [firearmsQuery.data, selectedIds.length]);

  const compareQuery = useQuery({
    queryKey: ["v1", "compare", selectedIds, distanceM, armorTier, hitZone],
    queryFn: () =>
      compareFirearms({
        items: selectedIds.map((id) => ({ firearm_id: id })),
        armor_tier: armorTier,
        distance_m: distanceM,
        hit_zone: hitZone,
      }),
    enabled: selectedIds.length >= 1,
  });

  const toggleWeapon = (id: number) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const items = compareQuery.data?.items ?? [];

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 border-b border-[#1e2a3a] pb-5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
            <Scale className="h-3.5 w-3.5" />
            <span>BALLISTIC COMPARISON // UP TO 3 WEAPONS</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
            So Sánh Vũ Khí Trực Tiếp
          </h1>
        </div>

        {/* Weapon Picker & Target Controls */}
        <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TacticalCard accent="cyan" className="p-4 lg:col-span-7">
            <div className="mb-3 font-mono text-xs uppercase text-[#00e5ff]">
              Chọn tối đa 3 khẩu súng ({selectedIds.length}/3)
            </div>
            <div className="flex flex-wrap gap-2">
              {(firearmsQuery.data ?? []).map((w) => {
                const active = selectedIds.includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleWeapon(w.id)}
                    className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors clip-chamfer-sm ${
                      active
                        ? "border-[#ff4d00] bg-[#ff4d00] font-bold text-[#07090d]"
                        : "border-[#1e2a3a] bg-[#07090d] text-[#9fb0c7] hover:border-[#00e5ff]"
                    }`}
                  >
                    {w.name} ({w.category})
                  </button>
                );
              })}
            </div>
          </TacticalCard>

          <TacticalCard accent="amber" className="p-4 lg:col-span-5">
            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-[#9fb0c7]">Cự ly:</span>
                  <span className="font-bold text-[#00e5ff]">{distanceM} m</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={distanceM}
                  onChange={(e) => setDistanceM(Number(e.target.value))}
                  className="w-full accent-[#00e5ff]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={hitZone}
                  onChange={(e) =>
                    setHitZone(e.target.value as "head" | "chest" | "stomach" | "limbs")
                  }
                  className="border border-[#1e2a3a] bg-[#07090d] px-2.5 py-2 text-[#e6edf3]"
                >
                  <option value="head">Đầu (Head)</option>
                  <option value="chest">Ngực (Chest)</option>
                  <option value="stomach">Bụng (Stomach)</option>
                  <option value="limbs">Tay/Chân (Limbs)</option>
                </select>
                <select
                  value={armorTier}
                  onChange={(e) => setArmorTier(Number(e.target.value))}
                  className="border border-[#1e2a3a] bg-[#07090d] px-2.5 py-2 text-[#e6edf3]"
                >
                  <option value={0}>Không giáp</option>
                  <option value={1}>Giáp C1</option>
                  <option value={2}>Giáp C2</option>
                  <option value={3}>Giáp C3</option>
                  <option value={4}>Giáp C4</option>
                  <option value={5}>Giáp C5</option>
                  <option value={6}>Giáp C6</option>
                </select>
              </div>
            </div>
          </TacticalCard>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item) => (
            <TacticalCard key={item.firearm.id} accent="cyan" className="p-5">
              <h2 className="font-display text-xl font-bold uppercase text-[#e6edf3]">
                {item.firearm.name}
              </h2>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
                <div className="border border-[#00e5ff]/40 bg-[#07090d] p-2">
                  <div className="text-[10px] text-[#7c8ea6]">TTK</div>
                  <div className="text-lg font-bold text-[#00e5ff]">
                    {item.simulation.ttk_ms}ms
                  </div>
                </div>
                <div className="border border-[#ff4d00]/40 bg-[#07090d] p-2">
                  <div className="text-[10px] text-[#7c8ea6]">BTK</div>
                  <div className="text-lg font-bold text-[#ff4d00]">
                    {item.simulation.btk}v
                  </div>
                </div>
                <div className="border border-[#1e2a3a] bg-[#07090d] p-2">
                  <div className="text-[10px] text-[#7c8ea6]">DPS</div>
                  <div className="text-lg font-bold text-[#e6edf3]">
                    {Math.round(item.simulation.dps_raw)}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 font-mono text-xs">
                {[
                  ["Sát thương/viên", item.simulation.d_flesh_per_pellet],
                  ["Phá giáp/viên", item.simulation.d_armor_per_pellet],
                  ["RPM", item.stats.rpm],
                  ["Sơ tốc", `${item.stats.muzzle_velocity_eff} m/s`],
                  ["ADS", `${item.stats.ads_time_ms} ms`],
                  ["Giật dọc", item.stats.recoil_vertical_eff],
                  ["Băng đạn", `${item.stats.mag_capacity} v`],
                  ["Di chuyển", `${item.stats.move_speed_pct}%`],
                ].map(([label, val]) => (
                  <div
                    key={String(label)}
                    className="flex justify-between border-b border-[#1e2a3a] py-1"
                  >
                    <span className="text-[#7c8ea6]">{label}</span>
                    <span className="font-bold text-[#e6edf3]">{val}</span>
                  </div>
                ))}
              </div>
            </TacticalCard>
          ))}
        </div>
      </div>
    </TacticalShell>
  );
}
