import { api } from "./api";

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface OperatorAbility {
  slot: "PASSIVE" | "TACTICAL" | "ULTIMATE";
  name: string;
  cooldown_s: number | null;
  description: string;
}

export interface OperatorItem {
  id: number;
  slug: string;
  codename: string;
  real_name: string;
  role: "ASSAULT" | "RECON" | "SUPPORT" | "BREACHER";
  faction: "PHANTOM" | "VANGUARD";
  difficulty: 1 | 2 | 3;
  base_hp: number;
  base_armor: number;
  speed_rating: number;
  bio: string;
  abilities: OperatorAbility[];
}

export interface MapCallout {
  code: string;
  name: string;
  zone: "SITE_A" | "SITE_B" | "MID" | "SPAWN";
  control_tip: string;
}

export interface TacticalMapItem {
  id: number;
  slug: string;
  name: string;
  location: string;
  modes: string[];
  engagement_range: "CLOSE" | "MEDIUM" | "LONG";
  description: string;
  callouts: MapCallout[];
}

export interface DevlogComment {
  id: number;
  author_codename: string;
  author_faction: "PHANTOM" | "VANGUARD";
  content: string;
  created_at: string;
}

export interface DevlogItem {
  id: number;
  slug: string;
  version: string;
  title: string;
  summary: string;
  content_markdown: string;
  author: string;
  published_at: string;
  tags: string[];
  comments_count: number;
}

export async function fetchOperators(params?: {
  role?: string;
  faction?: string;
}): Promise<OperatorItem[]> {
  const { data } = await api.get<OperatorItem[] | PaginatedResponse<OperatorItem>>(
    "/v1/operators/",
    { params }
  );
  return Array.isArray(data) ? data : data.results;
}

export async function fetchMaps(): Promise<TacticalMapItem[]> {
  const { data } = await api.get<TacticalMapItem[] | PaginatedResponse<TacticalMapItem>>(
    "/v1/maps/"
  );
  return Array.isArray(data) ? data : data.results;
}

export async function fetchDevlogs(page = 1): Promise<PaginatedResponse<DevlogItem>> {
  const { data } = await api.get<DevlogItem[] | PaginatedResponse<DevlogItem>>(
    "/v1/devlogs/",
    { params: { page } }
  );
  if (Array.isArray(data)) {
    return { count: data.length, next: null, previous: null, results: data };
  }
  return data;
}

export async function fetchDevlogComments(slug: string): Promise<DevlogComment[]> {
  const { data } = await api.get<DevlogComment[] | PaginatedResponse<DevlogComment>>(
    `/v1/devlogs/${slug}/comments/`
  );
  return Array.isArray(data) ? data : data.results;
}

export async function postDevlogComment(
  slug: string,
  content: string
): Promise<DevlogComment> {
  const { data } = await api.post<DevlogComment>(
    `/v1/devlogs/${slug}/comments/`,
    { content }
  );
  return data;
}
