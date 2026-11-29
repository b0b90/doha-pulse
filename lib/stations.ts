import stationsJson from "@/data/stations.json";
import type { Station } from "@/types/station";

/**
 * Seed stations, typed. The JSON file is the source of truth when Supabase
 * is not configured. The file is an object `{ stations: [...] }`; unwrap it
 * here so the rest of the code always sees an array.
 */
const raw = stationsJson as unknown as Station[] | { stations: Station[] };
export const SEED_STATIONS: Station[] = Array.isArray(raw) ? raw : raw.stations;

export function getAllStations(): Station[] {
  return [...SEED_STATIONS];
}

export function getStationBySlug(slug: string): Station | undefined {
  return SEED_STATIONS.find((s) => s.slug === slug);
}

export function getStationSlugs(): string[] {
  return SEED_STATIONS.map((s) => s.slug);
}

export function getDistricts(): string[] {
  return [...new Set(SEED_STATIONS.map((s) => s.district))].sort();
}

export function getAreaTags(): string[] {
  return [...new Set(SEED_STATIONS.map((s) => s.areaTag))].sort();
}

export interface StationFilters {
  query?: string;
  dcFastOnly?: boolean;
  acOnly?: boolean;
  teslaOnly?: boolean;
  connector?: string | null;
  district?: string | null;
  areaTag?: string | null;
  issuesOnly?: boolean;
  status?: string | null;
}

export function filterStations(
  stations: Station[],
  filters: StationFilters,
): Station[] {
  const q = (filters.query ?? "").trim().toLowerCase();
  return stations.filter((s) => {
    if (q) {
      const hay = `${s.name.en} ${s.name.ar} ${s.district} ${s.operator} ${s.address}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.dcFastOnly && (s.maxKw ?? 0) < 50) return false;
    if (filters.acOnly && (s.maxKw ?? 0) >= 50) return false;
    if (filters.teslaOnly && s.operator !== "Tesla") return false;
    if (filters.connector) {
      if (!s.connectors.some((c) => c.type === filters.connector)) return false;
    }
    if (filters.district && s.district !== filters.district) return false;
    if (filters.areaTag && s.areaTag !== filters.areaTag) return false;
    if (filters.issuesOnly && s.status !== "reported-broken") return false;
    if (filters.status && s.status !== filters.status) return false;
    return true;
  });
}

export type StationSort = "power-desc" | "power-asc" | "verified-first" | "name-asc";

export function sortStations(stations: Station[], sort: StationSort): Station[] {
  const copy = [...stations];
  switch (sort) {
    case "power-desc":
      return copy.sort((a, b) => (b.maxKw ?? 0) - (a.maxKw ?? 0));
    case "power-asc":
      return copy.sort((a, b) => (a.maxKw ?? 0) - (b.maxKw ?? 0));
    case "verified-first": {
      const rank: Record<string, number> = {
        verified: 0,
        unverified: 1,
        "reported-broken": 2,
      };
      return copy.sort(
        (a, b) => rank[a.status] - rank[b.status] || (b.maxKw ?? 0) - (a.maxKw ?? 0),
      );
    }
    case "name-asc":
      return copy.sort((a, b) => a.name.en.localeCompare(b.name.en));
    default:
      return copy;
  }
}

/** GeoJSON FeatureCollection of the seed stations (for map export / feeds). */
export function stationsToGeoJSON(stations: Station[]) {
  return {
    type: "FeatureCollection" as const,
    features: stations.map((s) => ({
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [s.lng, s.lat] as [number, number] },
      properties: {
        id: s.id,
        slug: s.slug,
        name: s.name.en,
        nameAr: s.name.ar,
        district: s.district,
        operator: s.operator,
        maxKw: s.maxKw,
        status: s.status,
        pricing: s.pricing,
      },
    })),
  };
}
