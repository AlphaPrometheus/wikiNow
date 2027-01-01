import { api } from "./api";

export interface QualityTier {
  rank: number;
  code: string;
  label: string;
  symbol: "STAR" | "MOON" | "SUN";
  symbol_count: number;
  color_hex: string;
  description?: string;
}

export interface Caliber {
  id: number;
  slug: string;
  code: string;
  name: string;
}

export interface Ammunition {
  id: number;
  slug: string;
  code: string | null;
  name: string;
  is_standard: boolean;
  penetration_level: number;
  armor_damage_ratio: string;
  flesh_damage_mod: string;
  velocity_mod: string;
  recoil_mod: string;
  sound_radius_mod: string;
  pellet_override: number | null;
}

export interface FirearmStats {
  base_damage: string;
  pellet_count: number;
  body_multipliers: Record<string, number>;
  rpm: number;
  muzzle_velocity: number;
  ads_spread: string;
  hipfire_spread: string;
  recoil_vertical: string;
  recoil_horizontal: string;
  ads_time_ms: number;
  swap_time_ms: number;
  reload_tactical_s: string;
  reload_empty_s: string;
  move_speed_pct: string;
  weight_kg: string;
  sound_radius_m: number;
}

export interface SlotType {
  id: number;
  code: string;
  name: string;
  sort_order: number;
}

export interface AttachmentModifier {
  id: number;
  stat_key: string;
  mod_type: "FLAT" | "PERCENT";
  value: string;
  active_only: boolean;
}

export interface Attachment {
  id: number;
  slug: string;
  code_name: string | null;
  name: string;
  slot_type: SlotType;
  is_toggleable: boolean;
  tactical_pros: string[] | null;
  tactical_cons: string[] | null;
  modifiers: AttachmentModifier[];
}

export interface FirearmSlot {
  id: number;
  slot_type: SlotType;
  slot_index: number;
  is_locked: boolean;
  default_attachment: Attachment | null;
  pos_x: string;
  pos_y: string;
  anchor_side: string;
}

export interface FirearmListItem {
  id: number;
  slug: string;
  code_name: string | null;
  name: string;
  short_description: string | null;
  category: string;
  equip_slot: string;
  max_attachments: number;
  mag_capacity: number;
  fire_modes: string[];
  faction: { id: number; slug: string; name: string; tag: string; theme_color: string } | null;
  base_quality: QualityTier;
  max_quality: QualityTier;
  caliber: Caliber;
  stats: FirearmStats;
}

export interface FirearmDetail extends FirearmListItem {
  damage_falloffs: Array<{ id: number; distance_m: number; damage_multiplier: string }>;
  slots: FirearmSlot[];
  ammunitions: Ammunition[];
}

export interface GunsmithCalculateResponse {
  firearm: { id: number; slug: string; name: string };
  stats: {
    base_damage: number;
    rpm: number;
    muzzle_velocity: number;
    muzzle_velocity_eff: number;
    ads_spread: number;
    hipfire_spread: number;
    recoil_vertical: number;
    recoil_vertical_eff: number;
    recoil_horizontal: number;
    recoil_horizontal_eff: number;
    ads_time_ms: number;
    swap_time_ms: number;
    reload_tactical_s: number;
    reload_empty_s: number;
    move_speed_pct: number;
    weight_kg: number;
    sound_radius_m: number;
    sound_radius_eff: number;
    mag_capacity: number;
    pellet_count: number;
  };
  simulation: {
    distance_m: number;
    hit_zone: string;
    armor_tier: number;
    m_dist: number;
    m_body: number;
    d_flesh_per_pellet: number;
    d_armor_per_pellet: number;
    btk: number;
    ttk_ms: number;
    dps_raw: number;
  };
  falloffs: Array<{ distance_m: number; damage_multiplier: number }>;
}

export async function fetchFirearms(): Promise<FirearmListItem[]> {
  const { data } = await api.get<FirearmListItem[]>("/v1/firearms/");
  return data;
}

export async function fetchFirearmDetail(slug: string, patch?: string): Promise<FirearmDetail> {
  const { data } = await api.get<FirearmDetail>(`/v1/firearms/${slug}/`, {
    params: patch ? { patch } : undefined,
  });
  return data;
}

export async function fetchFirearmAttachments(
  slug: string
): Promise<{ firearm_slug: string; slots: Record<string, Attachment[]> }> {
  const { data } = await api.get<{ firearm_slug: string; slots: Record<string, Attachment[]> }>(
    `/v1/firearms/${slug}/attachments/`
  );
  return data;
}

export async function calculateGunsmith(
  payload: {
    firearm_id: number;
    ammo_id?: number | null;
    attachments: Array<{ id: number; active: boolean }>;
    distance_m: number;
    hit_zone: "head" | "chest" | "stomach" | "limbs";
    armor_tier: number;
  },
  patch?: string
): Promise<GunsmithCalculateResponse> {
  const { data } = await api.post<GunsmithCalculateResponse>("/v1/gunsmith/calculate/", payload, {
    params: patch ? { patch } : undefined,
  });
  return data;
}

export interface PatchItem {
  id: number;
  version: string;
  slug: string;
  title: string;
  channel: "BETA" | "LIVE" | "ARCHIVED";
  sequence_order: number;
  parent_version: string | null;
  is_current_live: boolean;
  release_date: string | null;
  summary: string | null;
}

export interface RevisionDiffItem {
  id: number;
  field_path: string;
  old_value: unknown;
  new_value: unknown;
  impact: "BUFF" | "NERF" | "NEUTRAL";
  note: string | null;
}

export interface EntityRevisionItem {
  id: number;
  patch_version: string;
  patch_slug: string;
  sequence_order: number;
  change_type: string;
  dev_note: string | null;
  diffs: RevisionDiffItem[];
}

export interface GlobalSearchResponse {
  firearms: Array<{ slug: string; name: string; category: string }>;
  melee: Array<{ slug: string; name: string; archetype: string }>;
  attachments: Array<{ slug: string; name: string }>;
  factions: Array<{ slug: string; name: string; tag: string }>;
  operators: Array<{ slug: string; name: string; codename: string | null }>;
}

export interface MeleeSkinItem {
  id: number;
  slug: string;
  name: string;
  collection_name: string | null;
  rarity: string;
  price_info: string | null;
  status: string;
  has_custom_draw: boolean;
  has_custom_inspect: boolean;
  has_custom_vfx: boolean;
  has_custom_sfx: boolean;
  has_finisher: boolean;
  variants: Array<{ name: string; color_hex: string; image_url?: string }> | null;
}

export interface MeleeWeaponItem {
  id: number;
  slug: string;
  name: string;
  short_description: string | null;
  archetype: string;
  light_damage: number;
  heavy_damage: number;
  backstab_oneshot: boolean;
  reach_m: string;
  light_swing_ms: number;
  heavy_swing_ms: number;
  penetration_level: number;
  move_speed_pct: string;
  skins: MeleeSkinItem[];
}

export interface FactionItem {
  id: number;
  slug: string;
  name: string;
  tag: string;
  alignment: string;
  faction_type: string;
  theme_color: string;
  combat_doctrine: string | null;
  signature_tech: string | null;
  lore_summary: string | null;
}

export async function fetchPatches(): Promise<PatchItem[]> {
  const { data } = await api.get<PatchItem[]>("/v1/patches/");
  return data;
}

export async function fetchFirearmHistory(
  slug: string
): Promise<{ entity_type: string; slug: string; revisions: EntityRevisionItem[] }> {
  const { data } = await api.get<{
    entity_type: string;
    slug: string;
    revisions: EntityRevisionItem[];
  }>(`/v1/history/firearm/${slug}/`);
  return data;
}

export async function compareFirearms(payload: {
  items: Array<{ firearm_id: number; ammo_id?: number | null }>;
  armor_tier: number;
  distance_m: number;
  hit_zone: "head" | "chest" | "stomach" | "limbs";
}): Promise<{ items: GunsmithCalculateResponse[] }> {
  const { data } = await api.post<{ items: GunsmithCalculateResponse[] }>("/v1/compare/", payload);
  return data;
}

export async function searchGlobal(q: string): Promise<GlobalSearchResponse> {
  const { data } = await api.get<GlobalSearchResponse>("/v1/search/", { params: { q } });
  return data;
}

export async function fetchMeleeList(): Promise<MeleeWeaponItem[]> {
  const { data } = await api.get<MeleeWeaponItem[]>("/v1/melee/");
  return data;
}

export async function fetchFactions(): Promise<FactionItem[]> {
  const { data } = await api.get<FactionItem[]>("/v1/factions/");
  return data;
}
