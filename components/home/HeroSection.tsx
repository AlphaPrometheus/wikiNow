"use client";

import React, { useState } from "react";
import { Crosshair, Database, Radio, ShieldAlert, Terminal } from "lucide-react";
import { PhantomScene3D, type SceneMode } from "@/components/three/PhantomScene3D";
import { TacticalButton } from "@/components/ui/tactical-button";
import { TacticalCard } from "@/components/ui/tactical-card";
import { useAuth } from "@/components/providers/QueryProvider";

interface HeroSectionProps {
  onOpenAuth: (tab: "login" | "register") => void;
}

export function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const [sceneMode, setSceneMode] = useState<SceneMode>("holo");
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden border-b border-[#00e5ff]/20 hud-grid-bg">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#00e5ff]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-[320px] w-[320px] rounded-full bg-[#ff4d00]/10 blur-[110px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        {/* Left Tactical Briefing */}
        <div className="relative z-10 lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2.5 border border-[#ff4d00]/45 bg-[#ff4d00]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff4d00] clip-chamfer-sm">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span>SEASON 04 // ZERO HOUR PROTOCOL</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-bold uppercase tracking-[0.06em] text-[#e6edf3] sm:text-5xl lg:text-6xl leading-[1.02]">
              PHANTOM WAR
              <span className="block text-[#00e5ff] drop-shadow-[0_0_24px_rgba(0,229,255,0.35)]">
                : THE ACE
              </span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#9fb0c7] sm:text-base">
              Cổng thông tin chiến thuật &amp; Wiki chính thức. Tra cứu chỉ số
              đạn đạo, sơ đồ giật súng, kỹ năng Đặc vụ, callout bản đồ và
              nhật ký cân bằng (Devlog) theo thời gian thực.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <TacticalButton size="lg" asChild>
              <a href="#wiki-db">
                <Database className="h-4 w-4" />
                Khám Phá Wiki
              </a>
            </TacticalButton>

            {user ? (
              <TacticalButton variant="outline" size="lg" asChild>
                <a href="#arsenal">
                  <Crosshair className="h-4 w-4" />
                  Loadout Của {user.codename}
                </a>
              </TacticalButton>
            ) : (
              <TacticalButton
                variant="amber"
                size="lg"
                onClick={() => onOpenAuth("register")}
              >
                <ShieldAlert className="h-4 w-4" />
                Gia Nhập Đặc Vụ
              </TacticalButton>
            )}
          </div>

          {/* Quick Telemetry Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            {[
              { label: "VŨ KHÍ", value: "142", accent: "text-[#00e5ff]" },
              { label: "ĐẶC VỤ", value: "28", accent: "text-[#e6edf3]" },
              { label: "BẢN ĐỒ", value: "12", accent: "text-[#e6edf3]" },
              { label: "BUILD", value: "v2.4.8", accent: "text-[#ff4d00]" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-[#1e2a3a] bg-[#0d121a]/80 px-3.5 py-2.5 clip-chamfer-sm"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#6d7f97]">
                  {stat.label}
                </div>
                <div
                  className={`mt-0.5 font-mono text-lg font-bold ${stat.accent}`}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive 3D Tactical Viewport */}
        <div className="relative lg:col-span-6">
          <TacticalCard
            chamfer="lg"
            className="relative h-[400px] sm:h-[460px] w-full overflow-hidden bg-[#080c12]/95"
          >
            {/* HUD Viewport Header */}
            <div className="pointer-events-none absolute top-0 left-0 right-0 z-10 flex items-center justify-between border-b border-[#00e5ff]/20 bg-[#07090d]/70 px-5 py-2.5 font-mono text-[11px]">
              <div className="flex items-center gap-2 text-[#00e5ff]">
                <Terminal className="h-3.5 w-3.5" />
                <span>3D WEAPON INSPECT // VX-9 PHANTOM</span>
              </div>
              <span className="text-[#ff4d00]">LIVE RENDER</span>
            </div>

            {/* 3D Canvas */}
            <PhantomScene3D mode={sceneMode} className="h-full w-full" />

            {/* Mode Switcher Overlay */}
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 border border-[#1e2a3a] bg-[#07090d]/85 px-3 py-2 backdrop-blur-sm clip-chamfer-sm">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#7c8ea6]">
                CHẾ ĐỘ QUÉT 3D (DI CHUỘT ĐỂ XOAY)
              </span>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "holo", label: "HOLO" },
                    { id: "wireframe", label: "X-RAY" },
                    { id: "ballistic", label: "COMBAT" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSceneMode(m.id)}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors clip-chamfer-sm cursor-pointer ${
                      sceneMode === m.id
                        ? m.id === "ballistic"
                          ? "bg-[#ff4d00] text-[#07090d]"
                          : "bg-[#00e5ff] text-[#07090d]"
                        : "bg-[#0d121a] text-[#7c8ea6] hover:text-[#e6edf3]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </TacticalCard>
        </div>
      </div>
    </section>
  );
}
