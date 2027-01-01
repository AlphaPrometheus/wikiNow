"use client";

import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Shield, Sparkles, Zap, Heart, Gauge } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { fetchOperators, type OperatorItem } from "@/lib/wiki-api";

const ROLES = ["ALL", "ASSAULT", "RECON", "SUPPORT", "BREACHER"] as const;
const FACTIONS = ["ALL", "PHANTOM", "VANGUARD"] as const;

export default function OperatorsPage() {
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [factionFilter, setFactionFilter] = useState<string>("ALL");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const operatorsQuery = useQuery({
    queryKey: ["v1", "operators"],
    queryFn: () => fetchOperators(),
  });

  const filtered = useMemo(() => {
    const list = operatorsQuery.data ?? [];
    return list.filter((op) => {
      if (roleFilter !== "ALL" && op.role !== roleFilter) return false;
      if (factionFilter !== "ALL" && op.faction !== factionFilter) return false;
      return true;
    });
  }, [operatorsQuery.data, roleFilter, factionFilter]);

  const activeOperator: OperatorItem | undefined = useMemo(() => {
    if (filtered.length === 0) return undefined;
    return filtered.find((o) => o.slug === selectedSlug) ?? filtered[0];
  }, [filtered, selectedSlug]);

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 border-b border-[#1e2a3a] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff4d00]">
              <Shield className="h-3.5 w-3.5" />
              <span>OPERATOR DOSSIER // CLASSIFIED ROSTER</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
              Hồ Sơ Đặc Vụ Chiến Đấu
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors clip-chamfer-sm ${
                  roleFilter === r
                    ? "border-[#00e5ff] bg-[#00e5ff] text-[#07090d]"
                    : "border-[#1e2a3a] bg-[#0d121a] text-[#9fb0c7] hover:border-[#00e5ff]/50"
                }`}
              >
                {r}
              </button>
            ))}
            {FACTIONS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFactionFilter(f)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors clip-chamfer-sm ${
                  factionFilter === f
                    ? "border-[#ff4d00] bg-[#ff4d00] text-[#07090d]"
                    : "border-[#1e2a3a] bg-[#0d121a] text-[#9fb0c7] hover:border-[#ff4d00]/50"
                }`}
              >
                {f === "ALL" ? "TẤT CẢ PHE" : f}
              </button>
            ))}
          </div>
        </div>

        {operatorsQuery.isError && (
          <TacticalCard accent="crimson" className="p-5 font-mono text-sm text-[#ff2a54]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                Không kết nối được tới Django API (`GET /api/v1/operators/`). Hãy khởi động server Django tại `localhost:8000`.
              </span>
            </div>
          </TacticalCard>
        )}

        {operatorsQuery.isLoading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse border border-[#1e2a3a] bg-[#0d121a] clip-chamfer"
              />
            ))}
          </div>
        )}

        {!operatorsQuery.isLoading && !operatorsQuery.isError && filtered.length === 0 && (
          <TacticalCard className="p-6 font-mono text-sm text-[#7c8ea6]">
            Không tìm thấy Đặc vụ phù hợp bộ lọc hiện tại.
          </TacticalCard>
        )}

        {filtered.length > 0 && activeOperator && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Roster List */}
            <div className="space-y-3 lg:col-span-4">
              {filtered.map((op) => {
                const isSelected = op.slug === activeOperator.slug;
                return (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => setSelectedSlug(op.slug)}
                    className={`w-full cursor-pointer border p-4 text-left transition-all clip-chamfer-sm ${
                      isSelected
                        ? "border-[#00e5ff] bg-[#00e5ff]/10"
                        : "border-[#1e2a3a] bg-[#0d121a] hover:border-[#00e5ff]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span
                        className={
                          op.faction === "PHANTOM"
                            ? "text-[#00e5ff]"
                            : "text-[#ff4d00]"
                        }
                      >
                        {op.faction} // {op.role}
                      </span>
                      <span className="text-[#7c8ea6]">
                        ĐỘ KHÓ: {"★".repeat(op.difficulty)}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-lg font-bold uppercase tracking-wider text-[#e6edf3]">
                      {op.codename}
                    </div>
                    <div className="font-mono text-xs text-[#7c8ea6]">
                      {op.real_name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Operator Detail */}
            <div className="space-y-6 lg:col-span-8">
              <TacticalCard
                accent={activeOperator.faction === "PHANTOM" ? "cyan" : "amber"}
                chamfer="lg"
                className="p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1e2a3a] pb-4">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-[#00e5ff]">
                      {activeOperator.faction} // {activeOperator.role}
                    </div>
                    <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wider">
                      {activeOperator.codename}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-[#7c8ea6]">
                      HỒ SƠ GỐC: {activeOperator.real_name}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
                    <div className="border border-[#1e2a3a] bg-[#07090d] px-3 py-2 clip-chamfer-sm">
                      <Heart className="mx-auto h-3.5 w-3.5 text-[#ff2a54]" />
                      <div className="mt-1 text-sm font-bold">{activeOperator.base_hp}</div>
                      <div className="text-[9px] text-[#6d7f97]">HP</div>
                    </div>
                    <div className="border border-[#1e2a3a] bg-[#07090d] px-3 py-2 clip-chamfer-sm">
                      <Shield className="mx-auto h-3.5 w-3.5 text-[#00e5ff]" />
                      <div className="mt-1 text-sm font-bold">{activeOperator.base_armor}</div>
                      <div className="text-[9px] text-[#6d7f97]">GIÁP</div>
                    </div>
                    <div className="border border-[#1e2a3a] bg-[#07090d] px-3 py-2 clip-chamfer-sm">
                      <Gauge className="mx-auto h-3.5 w-3.5 text-[#ff4d00]" />
                      <div className="mt-1 text-sm font-bold">{activeOperator.speed_rating}</div>
                      <div className="text-[9px] text-[#6d7f97]">TỐC ĐỘ</div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#b7c4d6]">
                  {activeOperator.bio}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                    // BỘ KỸ NĂNG CHIẾN THUẬT
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {activeOperator.abilities.map((ab) => (
                      <div
                        key={ab.name}
                        className="border border-[#1e2a3a] bg-[#07090d] p-4 clip-chamfer-sm"
                      >
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="flex items-center gap-1 text-[#ff4d00] font-bold">
                            {ab.slot === "ULTIMATE" ? (
                              <Sparkles className="h-3 w-3" />
                            ) : (
                              <Zap className="h-3 w-3" />
                            )}
                            {ab.slot}
                          </span>
                          <span className="text-[#6d7f97]">
                            {ab.cooldown_s ? `${ab.cooldown_s}s CD` : "PASSIVE"}
                          </span>
                        </div>
                        <div className="mt-2 font-display text-sm font-bold uppercase text-[#e6edf3]">
                          {ab.name}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#8fa1b9]">
                          {ab.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </TacticalCard>
            </div>
          </div>
        )}
      </div>
    </TacticalShell>
  );
}
