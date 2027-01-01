"use client";

import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Compass, Map as MapIcon, Crosshair } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { fetchMaps, type TacticalMapItem } from "@/lib/wiki-api";

const ZONES = ["ALL", "SITE_A", "SITE_B", "MID", "SPAWN"] as const;

export default function MapsPage() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [zoneFilter, setZoneFilter] = useState<string>("ALL");

  const mapsQuery = useQuery({
    queryKey: ["v1", "maps"],
    queryFn: fetchMaps,
  });

  const maps = mapsQuery.data ?? [];
  const activeMap: TacticalMapItem | undefined = useMemo(() => {
    if (maps.length === 0) return undefined;
    return maps.find((m) => m.slug === selectedSlug) ?? maps[0];
  }, [maps, selectedSlug]);

  const filteredCallouts = useMemo(() => {
    if (!activeMap) return [];
    if (zoneFilter === "ALL") return activeMap.callouts;
    return activeMap.callouts.filter((c) => c.zone === zoneFilter);
  }, [activeMap, zoneFilter]);

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 border-b border-[#1e2a3a] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
              <MapIcon className="h-3.5 w-3.5" />
              <span>TACTICAL CARTOGRAPHY // CALLOUT INTEL</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
              Bản Đồ Chiến Thuật &amp; Callout
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {maps.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedSlug(m.slug)}
                className={`cursor-pointer border px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition-colors clip-chamfer-sm ${
                  activeMap?.slug === m.slug
                    ? "border-[#00e5ff] bg-[#00e5ff] text-[#07090d]"
                    : "border-[#1e2a3a] bg-[#0d121a] text-[#9fb0c7] hover:border-[#00e5ff]/50"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {mapsQuery.isError && (
          <TacticalCard accent="crimson" className="p-5 font-mono text-sm text-[#ff2a54]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                Không kết nối được tới Django API (`GET /api/v1/maps/`). Hãy khởi động server Django tại `localhost:8000`.
              </span>
            </div>
          </TacticalCard>
        )}

        {mapsQuery.isLoading && (
          <div className="h-64 animate-pulse border border-[#1e2a3a] bg-[#0d121a] clip-chamfer" />
        )}

        {activeMap && (
          <div className="space-y-6">
            <TacticalCard chamfer="lg" className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#00e5ff]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>{activeMap.location}</span>
                    <span>•</span>
                    <span>CỰ LY: {activeMap.engagement_range}</span>
                  </div>
                  <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wider">
                    {activeMap.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9fb0c7]">
                    {activeMap.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeMap.modes.map((mode) => (
                    <span
                      key={mode}
                      className="border border-[#ff4d00]/40 bg-[#ff4d00]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#ff4d00] clip-chamfer-sm"
                    >
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
            </TacticalCard>

            {/* Zone Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs uppercase tracking-wider text-[#9fb0c7]">
                DANH SÁCH CALLOUT ({filteredCallouts.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {ZONES.map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setZoneFilter(z)}
                    className={`cursor-pointer border px-3 py-1 font-mono text-[10px] font-bold uppercase transition-colors clip-chamfer-sm ${
                      zoneFilter === z
                        ? "border-[#ff4d00] bg-[#ff4d00] text-[#07090d]"
                        : "border-[#1e2a3a] bg-[#0d121a] text-[#7c8ea6] hover:text-[#e6edf3]"
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCallouts.map((c) => (
                <TacticalCard key={c.code} accent="cyan" className="p-4">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#00e5ff] font-bold">{c.code}</span>
                    <span className="border border-[#1e2a3a] bg-[#07090d] px-2 py-0.5 text-[#ff4d00]">
                      {c.zone}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 font-display text-base font-bold uppercase text-[#e6edf3]">
                    <Crosshair className="h-4 w-4 text-[#00e5ff]" />
                    <span>{c.name}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8fa1b9]">
                    {c.control_tip}
                  </p>
                </TacticalCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </TacticalShell>
  );
}
