"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Crosshair, ExternalLink, Shield, Sliders, Wrench, Zap, AlertTriangle } from "lucide-react";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { AuthModal } from "@/components/auth/AuthModal";
import { TacticalCard } from "@/components/ui/tactical-card";
import { TacticalButton } from "@/components/ui/tactical-button";
import {
  calculateGunsmith,
  fetchFirearmAttachments,
  fetchFirearmDetail,
  fetchFirearms,
  fetchPatches,
  type Attachment,
} from "@/lib/arsenal-api";

const PEN_COLORS: Record<number, string> = {
  1: "#D1D5DB",
  2: "#22C55E",
  3: "#3B82F6",
  4: "#A855F7",
  5: "#EAB308",
  6: "#EF4444",
};

export default function GunsmithPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [selectedPatch, setSelectedPatch] = useState<string>("");
  const [selectedAmmoId, setSelectedAmmoId] = useState<number | null>(null);
  const [equippedBySlot, setEquippedBySlot] = useState<Record<string, number | null>>({});
  const [toggledActive, setToggledActive] = useState<Record<number, boolean>>({});
  const [distanceM, setDistanceM] = useState<number>(25);
  const [hitZone, setHitZone] = useState<"head" | "chest" | "stomach" | "limbs">("chest");
  const [armorTier, setArmorTier] = useState<number>(3);

  const patchesQuery = useQuery({
    queryKey: ["v1", "patches"],
    queryFn: fetchPatches,
  });

  const firearmsQuery = useQuery({
    queryKey: ["v1", "firearms"],
    queryFn: fetchFirearms,
  });

  useEffect(() => {
    if (!selectedSlug && firearmsQuery.data && firearmsQuery.data.length > 0) {
      setSelectedSlug(firearmsQuery.data[0].slug);
    }
  }, [firearmsQuery.data, selectedSlug]);

  const detailQuery = useQuery({
    queryKey: ["v1", "firearm", selectedSlug, selectedPatch],
    queryFn: () => fetchFirearmDetail(selectedSlug, selectedPatch || undefined),
    enabled: Boolean(selectedSlug),
  });

  const attachmentsQuery = useQuery({
    queryKey: ["v1", "firearm-attachments", selectedSlug],
    queryFn: () => fetchFirearmAttachments(selectedSlug),
    enabled: Boolean(selectedSlug),
  });

  const firearm = detailQuery.data;

  useEffect(() => {
    if (!firearm) return;
    const stdAmmo = firearm.ammunitions.find((a) => a.is_standard) ?? firearm.ammunitions[0];
    setSelectedAmmoId(stdAmmo ? stdAmmo.id : null);
    setEquippedBySlot({});
    setToggledActive({});
  }, [firearm?.id]);

  const equippedList = useMemo(() => {
    const entries: Array<{ id: number; active: boolean }> = [];
    Object.values(equippedBySlot).forEach((attId) => {
      if (attId) {
        entries.push({ id: attId, active: toggledActive[attId] ?? true });
      }
    });
    return entries;
  }, [equippedBySlot, toggledActive]);

  const calcQuery = useQuery({
    queryKey: [
      "v1",
      "gunsmith-calc",
      firearm?.id,
      selectedPatch,
      selectedAmmoId,
      equippedList,
      distanceM,
      hitZone,
      armorTier,
    ],
    queryFn: () =>
      calculateGunsmith(
        {
          firearm_id: firearm!.id,
          ammo_id: selectedAmmoId,
          attachments: equippedList,
          distance_m: distanceM,
          hit_zone: hitZone,
          armor_tier: armorTier,
        },
        selectedPatch || undefined
      ),
    enabled: Boolean(firearm?.id),
  });

  const maxAttachments = firearm?.max_attachments ?? 5;
  const equippedCount = equippedList.length;

  const handleSelectAttachment = (slotCode: string, attIdStr: string) => {
    const nextId = attIdStr ? Number(attIdStr) : null;
    if (nextId !== null && !equippedBySlot[slotCode] && equippedCount >= maxAttachments) {
      return;
    }
    setEquippedBySlot((prev) => ({ ...prev, [slotCode]: nextId }));
    if (nextId !== null && toggledActive[nextId] === undefined) {
      setToggledActive((prev) => ({ ...prev, [nextId]: true }));
    }
  };

  const sim = calcQuery.data?.simulation;
  const calcStats = calcQuery.data?.stats;
  const baseStats = firearm?.stats;

  const attachmentById = useMemo(() => {
    const map = new Map<number, Attachment>();
    const slotsMap = attachmentsQuery.data?.slots ?? {};
    Object.values(slotsMap).forEach((list) => {
      list.forEach((a) => map.set(a.id, a));
    });
    return map;
  }, [attachmentsQuery.data]);

  return (
    <div className="flex min-h-screen flex-col bg-[#07090d] text-[#e6edf3]">
      <Navbar
        onOpenAuth={(tab) => {
          setAuthTab(tab);
          setAuthOpen(true);
        }}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 border-b border-[#1e2a3a] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00e5ff]">
              <Wrench className="h-3.5 w-3.5" />
              <span>GUNSMITH LAB // REALTIME TTK & CLAMPING ENGINE</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl">
              Xưởng Độ Súng & Mô Phỏng Sát Thương
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedPatch}
              onChange={(e) => setSelectedPatch(e.target.value)}
              className="border border-[#00e5ff]/50 bg-[#0d121a] px-2.5 py-1.5 font-mono text-xs text-[#00e5ff]"
              title="Chuyển phiên bản LIVE / BETA"
            >
              <option value="">LIVE HIỆN HÀNH</option>
              {(patchesQuery.data ?? []).map((p) => (
                <option key={p.id} value={p.version}>
                  {p.version} ({p.channel})
                </option>
              ))}
            </select>
            {(firearmsQuery.data ?? []).map((w) => (
              <TacticalButton
                key={w.id}
                size="sm"
                variant={w.slug === selectedSlug ? "amber" : "outline"}
                onClick={() => setSelectedSlug(w.slug)}
              >
                {w.name}
              </TacticalButton>
            ))}
          </div>
        </div>

        {firearmsQuery.isError && (
          <TacticalCard accent="crimson" className="p-5 font-mono text-sm text-[#ff2a54]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              <span>
                Không kết nối được tới Django API (`http://localhost:8000/api/v1/firearms/`). Hãy bật server Django.
              </span>
            </div>
          </TacticalCard>
        )}

        {firearm && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT: Gunsmith Slots & Ammo */}
            <div className="space-y-6 lg:col-span-7">
              {/* Weapon Banner */}
              <TacticalCard accent="cyan" className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#7c8ea6]">
                      <span>{firearm.category}</span>
                      <span>•</span>
                      <span>{firearm.caliber.code}</span>
                      {firearm.faction && (
                        <>
                          <span>•</span>
                          <span style={{ color: firearm.faction.theme_color }}>
                            [{firearm.faction.tag}] {firearm.faction.name}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1 flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-wide">
                      <span>{firearm.name}</span>
                      <Link
                        href={`/firearms/${firearm.slug}`}
                        className="inline-flex items-center gap-1 border border-[#00e5ff]/40 px-2 py-0.5 font-mono text-[10px] text-[#00e5ff] hover:bg-[#00e5ff]/10"
                      >
                        <span>CHI TIẾT &amp; LỊCH SỬ</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </h2>
                    {firearm.short_description && (
                      <p className="mt-1 text-sm text-[#9fb0c7]">{firearm.short_description}</p>
                    )}
                  </div>

                  <div className="border border-[#1e2a3a] bg-[#07090d] px-3 py-2 text-right font-mono clip-chamfer-sm">
                    <div className="text-[10px] text-[#7c8ea6]">GIỚI HẠN PHỤ KIỆN</div>
                    <div className="text-lg font-bold text-[#00e5ff]">
                      {equippedCount} / {maxAttachments}
                    </div>
                  </div>
                </div>
              </TacticalCard>

              {/* Ammunition Selector */}
              <TacticalCard accent="amber" className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff4d00]">
                    <Zap className="h-4 w-4" />
                    <span>Chọn Loại Đạn ({firearm.caliber.code})</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#7c8ea6]">THANG XUYÊN GIÁP 1–6</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {firearm.ammunitions.map((ammo) => {
                    const active = ammo.id === selectedAmmoId;
                    const penColor = PEN_COLORS[ammo.penetration_level] ?? "#D1D5DB";
                    return (
                      <button
                        key={ammo.id}
                        type="button"
                        onClick={() => setSelectedAmmoId(ammo.id)}
                        className={`cursor-pointer border p-3 text-left transition-colors clip-chamfer-sm ${
                          active
                            ? "border-[#ff4d00] bg-[#ff4d00]/15"
                            : "border-[#1e2a3a] bg-[#07090d] hover:border-[#33465e]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold uppercase">
                            {ammo.code || ammo.name}
                          </span>
                          <span
                            className="px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#07090d]"
                            style={{ backgroundColor: penColor }}
                          >
                            PEN L{ammo.penetration_level}
                          </span>
                        </div>
                        <div className="mt-2 space-y-0.5 font-mono text-[11px] text-[#9fb0c7]">
                          <div>Flesh: x{ammo.flesh_damage_mod}</div>
                          <div>Armor: x{ammo.armor_damage_ratio}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </TacticalCard>

              {/* Gunsmith Attachment Slots */}
              <TacticalCard accent="cyan" className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                    <Sliders className="h-4 w-4" />
                    <span>Khe Phụ Kiện Gunsmith</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEquippedBySlot({})}
                    className="cursor-pointer font-mono text-[11px] text-[#7c8ea6] hover:text-[#ff4d00]"
                  >
                    [GỠ TẤT CẢ]
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {firearm.slots.map((slot) => {
                    const code = slot.slot_type.code;
                    const options = attachmentsQuery.data?.slots?.[code] ?? [];
                    const selectedId = equippedBySlot[code] ?? null;
                    const selectedAtt = selectedId ? attachmentById.get(selectedId) : undefined;
                    const isLimitReached = !selectedId && equippedCount >= maxAttachments;

                    return (
                      <div
                        key={slot.id}
                        className="border border-[#1e2a3a] bg-[#07090d] p-3 clip-chamfer-sm"
                      >
                        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                          <span className="font-bold text-[#00e5ff]">{slot.slot_type.name}</span>
                          <span className="text-[#6d7f97]">{code}</span>
                        </div>

                        <select
                          value={selectedId ?? ""}
                          disabled={slot.is_locked || options.length === 0}
                          onChange={(e) => handleSelectAttachment(code, e.target.value)}
                          className="w-full border border-[#1e2a3a] bg-[#0d121a] px-2.5 py-2 font-mono text-xs text-[#e6edf3] focus:border-[#00e5ff] focus:outline-none disabled:opacity-50"
                        >
                          <option value="">
                            {isLimitReached ? "-- Đã đủ 5/5 phụ kiện --" : "-- Mặc định (Trống) --"}
                          </option>
                          {options.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.name}
                            </option>
                          ))}
                        </select>

                        {selectedAtt && (
                          <div className="mt-2 space-y-1 text-[11px]">
                            {selectedAtt.is_toggleable && (
                              <label className="flex cursor-pointer items-center gap-2 font-mono text-[#00e5ff]">
                                <input
                                  type="checkbox"
                                  checked={toggledActive[selectedAtt.id] ?? true}
                                  onChange={(e) =>
                                    setToggledActive((prev) => ({
                                      ...prev,
                                      [selectedAtt.id]: e.target.checked,
                                    }))
                                  }
                                />
                                <span>Bật chế độ chủ động (Active)</span>
                              </label>
                            )}
                            {selectedAtt.tactical_pros?.map((p) => (
                              <div key={p} className="text-[#22c55e]">
                                + {p}
                              </div>
                            ))}
                            {selectedAtt.tactical_cons?.map((c) => (
                              <div key={c} className="text-[#ff4d00]">
                                - {c}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </TacticalCard>
            </div>

            {/* RIGHT: Simulator Controls & Live Telemetry */}
            <div className="space-y-6 lg:col-span-5">
              {/* Target Parameters */}
              <TacticalCard accent="amber" className="p-5">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff4d00]">
                  <Crosshair className="h-4 w-4" />
                  <span>Tham Số Mục Tiêu (100 HP)</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="mb-1 flex justify-between font-mono text-xs">
                      <span className="text-[#9fb0c7]">Cự ly giao tranh</span>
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
                    <div>
                      <label className="mb-1 block font-mono text-[11px] uppercase text-[#9fb0c7]">
                        Vùng trúng
                      </label>
                      <select
                        value={hitZone}
                        onChange={(e) =>
                          setHitZone(e.target.value as "head" | "chest" | "stomach" | "limbs")
                        }
                        className="w-full border border-[#1e2a3a] bg-[#07090d] px-2.5 py-2 font-mono text-xs text-[#e6edf3]"
                      >
                        <option value="head">Đầu (Head)</option>
                        <option value="chest">Ngực (Chest)</option>
                        <option value="stomach">Bụng (Stomach)</option>
                        <option value="limbs">Tay/Chân (Limbs)</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block font-mono text-[11px] uppercase text-[#9fb0c7]">
                        Cấp Giáp (C0–C6)
                      </label>
                      <select
                        value={armorTier}
                        onChange={(e) => setArmorTier(Number(e.target.value))}
                        className="w-full border border-[#1e2a3a] bg-[#07090d] px-2.5 py-2 font-mono text-xs text-[#e6edf3]"
                      >
                        <option value={0}>Không giáp (0)</option>
                        <option value={1}>Giáp C1 (40)</option>
                        <option value={2}>Giáp C2 (55)</option>
                        <option value={3}>Giáp C3 (75)</option>
                        <option value={4}>Giáp C4 (100)</option>
                        <option value={5}>Giáp C5 (125)</option>
                        <option value={6}>Giáp C6 (150)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </TacticalCard>

              {/* TTK / BTK Output */}
              {sim && (
                <TacticalCard accent="cyan" className="p-5">
                  <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                    <span className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Kết Quả Mô Phỏng TTK
                    </span>
                    <span className="text-[#7c8ea6]">M_dist: {sim.m_dist}x</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="border border-[#00e5ff]/40 bg-[#07090d] p-3 clip-chamfer-sm">
                      <div className="font-mono text-[10px] text-[#7c8ea6]">TTK</div>
                      <div className="mt-1 font-display text-2xl font-bold text-[#00e5ff]">
                        {sim.ttk_ms}
                        <span className="ml-1 text-xs font-normal">ms</span>
                      </div>
                    </div>
                    <div className="border border-[#ff4d00]/40 bg-[#07090d] p-3 clip-chamfer-sm">
                      <div className="font-mono text-[10px] text-[#7c8ea6]">BTK</div>
                      <div className="mt-1 font-display text-2xl font-bold text-[#ff4d00]">
                        {sim.btk}
                        <span className="ml-1 text-xs font-normal">viên</span>
                      </div>
                    </div>
                    <div className="border border-[#1e2a3a] bg-[#07090d] p-3 clip-chamfer-sm">
                      <div className="font-mono text-[10px] text-[#7c8ea6]">DPS</div>
                      <div className="mt-1 font-display text-2xl font-bold text-[#e6edf3]">
                        {Math.round(sim.dps_raw)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-between border-t border-[#1e2a3a] pt-3 font-mono text-xs text-[#9fb0c7]">
                    <span>D_flesh: {sim.d_flesh_per_pellet}</span>
                    <span>D_armor: {sim.d_armor_per_pellet}</span>
                    <span>Zone: x{sim.m_body}</span>
                  </div>
                </TacticalCard>
              )}

              {/* Clamped Weapon Stats */}
              {calcStats && baseStats && (
                <TacticalCard accent="cyan" className="p-5">
                  <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[#00e5ff]">
                    Chỉ Số Sau Độ (Đã Clamping)
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    {[
                      ["ADS (ms)", calcStats.ads_time_ms, baseStats.ads_time_ms, "ms"],
                      ["Sơ tốc", calcStats.muzzle_velocity_eff, baseStats.muzzle_velocity, "m/s"],
                      ["Giật dọc", calcStats.recoil_vertical_eff, Number(baseStats.recoil_vertical), ""],
                      ["Giật ngang", calcStats.recoil_horizontal_eff, Number(baseStats.recoil_horizontal), ""],
                      ["Tản đạn hông", calcStats.hipfire_spread, Number(baseStats.hipfire_spread), "°"],
                      ["Băng đạn", calcStats.mag_capacity, firearm.mag_capacity, "v"],
                      ["Thay đạn", calcStats.reload_tactical_s, Number(baseStats.reload_tactical_s), "s"],
                      ["Di chuyển", calcStats.move_speed_pct, Number(baseStats.move_speed_pct), "%"],
                      ["Tiếng súng", calcStats.sound_radius_eff, baseStats.sound_radius_m, "m"],
                      ["Khối lượng", calcStats.weight_kg, Number(baseStats.weight_kg), "kg"],
                    ].map(([label, val, base, unit]) => (
                      <div
                        key={String(label)}
                        className="flex items-center justify-between border border-[#1e2a3a] bg-[#07090d] px-2.5 py-1.5"
                      >
                        <span className="text-[#7c8ea6]">{label}</span>
                        <span>
                          <strong className="text-[#e6edf3]">
                            {val}
                            {unit}
                          </strong>
                          {Number(val) !== Number(base) && (
                            <span className="ml-1 text-[10px] text-[#00e5ff]">
                              ({base})
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </TacticalCard>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />

      <AuthModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultTab={authTab}
      />
    </div>
  );
}
