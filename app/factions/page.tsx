"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Flag } from "lucide-react";
import { TacticalShell } from "@/components/layout/TacticalShell";
import { TacticalCard } from "@/components/ui/tactical-card";
import { fetchFactions } from "@/lib/arsenal-api";

export default function FactionsPage() {
  const factionsQuery = useQuery({
    queryKey: ["v1", "factions"],
    queryFn: fetchFactions,
  });

  const factions = factionsQuery.data ?? [];

  return (
    <TacticalShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 border-b border-[#1e2a3a] pb-5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
            <Flag className="h-3.5 w-3.5" />
            <span>WORLD LORE // FACTIONS &amp; DOCTRINES</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
            Các Phe Phái Trong Vũ Trụ Phantom War
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {factions.map((fac) => (
            <TacticalCard key={fac.id} accent="cyan" className="p-5">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold" style={{ color: fac.theme_color }}>
                  [{fac.tag}] {fac.alignment}
                </span>
                <span className="text-[#7c8ea6]">{fac.faction_type}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold uppercase text-[#e6edf3]">
                {fac.name}
              </h2>
              {fac.combat_doctrine && (
                <p className="mt-2 text-xs text-[#9fb0c7]">
                  <strong className="text-[#00e5ff]">Học thuyết:</strong> {fac.combat_doctrine}
                </p>
              )}
              {fac.signature_tech && (
                <p className="mt-1 text-xs text-[#9fb0c7]">
                  <strong className="text-[#ff4d00]">Công nghệ:</strong> {fac.signature_tech}
                </p>
              )}
              {fac.lore_summary && (
                <p className="mt-3 text-xs leading-relaxed text-[#7c8ea6]">
                  {fac.lore_summary}
                </p>
              )}
            </TacticalCard>
          ))}
        </div>
      </div>
    </TacticalShell>
  );
}
