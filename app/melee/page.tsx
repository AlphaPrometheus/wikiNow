"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, Swords } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { fetchMeleeList } from "@/lib/arsenal-api";

export default function MeleePage() {
  const meleeQuery = useQuery({
    queryKey: ["v1", "melee"],
    queryFn: fetchMeleeList,
  });

  const weapons = meleeQuery.data ?? [];

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 border-b border-[#1e2a3a] pb-5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff4d00]">
            <Swords className="h-3.5 w-3.5" />
            <span>MELEE &amp; COSMETIC SKINS // 1-HIT BACKSTAB</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
            Vũ Khí Cận Chiến &amp; Bộ Sưu Tập Skin
          </h1>
        </div>

        <div className="space-y-6">
          {weapons.map((w) => (
            <TacticalCard key={w.id} accent="amber" className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-[#ff4d00]">{w.archetype}</div>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase">
                    {w.name}
                  </h2>
                  {w.short_description && (
                    <p className="mt-1 text-sm text-[#9fb0c7]">{w.short_description}</p>
                  )}
                </div>
                {w.backstab_oneshot && (
                  <span className="border border-[#ff2a54]/50 bg-[#ff2a54]/10 px-3 py-1 font-mono text-xs font-bold text-[#ff2a54]">
                    ĐÂM SAU LƯNG 1-HIT KILL
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-6">
                {[
                  ["Chém thường", `${w.light_damage} DMG`],
                  ["Chém mạnh", `${w.heavy_damage} DMG`],
                  ["Tầm với", `${w.reach_m} m`],
                  ["Vung nhẹ", `${w.light_swing_ms} ms`],
                  ["Xuyên giáp", `L${w.penetration_level}`],
                  ["Tốc chạy", `${w.move_speed_pct}%`],
                ].map(([k, v]) => (
                  <div key={k} className="border border-[#1e2a3a] bg-[#07090d] p-2.5">
                    <div className="text-[10px] text-[#7c8ea6]">{k}</div>
                    <div className="mt-0.5 font-bold text-[#e6edf3]">{v}</div>
                  </div>
                ))}
              </div>

              {w.skins.length > 0 && (
                <div className="mt-5 border-t border-[#1e2a3a] pt-4">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#00e5ff]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>SKIN THẨM MỸ ({w.skins.length}) — BAO GỒM KHI SỞ HỮU</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {w.skins.map((s) => (
                      <div
                        key={s.id}
                        className="border border-[#1e2a3a] bg-[#07090d] p-3 font-mono text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-[#e6edf3]">
                            {s.name}
                          </span>
                          <span className="text-[#a855f7] font-bold">{s.rarity}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
                          {s.has_custom_draw && <span className="border border-[#00e5ff]/40 px-1.5 py-0.5 text-[#00e5ff]">Draw</span>}
                          {s.has_custom_inspect && <span className="border border-[#00e5ff]/40 px-1.5 py-0.5 text-[#00e5ff]">Inspect</span>}
                          {s.has_custom_vfx && <span className="border border-[#00e5ff]/40 px-1.5 py-0.5 text-[#00e5ff]">VFX</span>}
                          {s.has_custom_sfx && <span className="border border-[#00e5ff]/40 px-1.5 py-0.5 text-[#00e5ff]">SFX</span>}
                          {s.has_finisher && <span className="border border-[#ff4d00]/40 px-1.5 py-0.5 text-[#ff4d00]">Finisher</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TacticalCard>
          ))}
        </div>
      </div>
    </TacticalShell>
  );
}
