/**
 * Doha Pulse — station data model.
 *
 * Seed data lives in `data/stations.json` and is the fallback source of
 * truth. When Supabase is configured, `lib/supabase.ts` reads from the
 * `stations` table instead; the JSON is still the seed for that table.
 *
 * Honesty rules (from the research report):
 * - Never invent a price: pricing is one of the three honest states below.
 * - Never invent a connector count or kW: unknown counts are `null`.
 * - `reportedKw` is only set when a driver check-in reported a delivered
 *   figure; nameplate kW is `maxKw`.
 * - `coordsApproximate` marks pins geocoded to a landmark/district rather
 *   than the charger itself.
 */

export type ConnectorType = "CCS2" | "Type 2" | "CHAdeMO" | "Type 1" | "Tesla";

export type PricingState = "free-reported" | "check-tarsheed-app" | "variable";

export type StationStatus = "verified" | "unverified" | "reported-broken";

export type AreaTag = "mall" | "metro" | "airport" | "landmark" | "public";

export interface StationConnector {
  type: ConnectorType;
  /** Number of plugs of this type. Null = not yet verified. */
  count: number | null;
  /** Nameplate kW per plug. */
  kw: number;
}

export interface Station {
  id: string;
  slug: string;
  name: { en: string; ar: string };
  district: string;
  operator: string;
  address: string;
  lat: number;
  lng: number;
  /** True when the pin is the landmark/district, not the charger itself. */
  coordsApproximate: boolean;
  connectors: StationConnector[];
  /** Highest nameplate kW at the station. Null when not yet verified. */
  maxKw: number | null;
  /** Delivered kW reported by drivers. Null when no report exists. */
  reportedKw: number | null;
  pricing: PricingState;
  status: StationStatus;
  amenities: string[];
  /** Opening hours as free text, e.g. "24/7". Null = not yet verified. */
  hours: string | null;
  notes: string;
  areaTag: AreaTag;
}

export const PRICING_LABELS: Record<PricingState, { en: string; ar: string }> = {
  "free-reported": {
    en: "Free (reported)",
    ar: "مجاني (حسب تقارير السائقين)",
  },
  "check-tarsheed-app": {
    en: "Check Tarsheed app",
    ar: "تحقق من تطبيق ترشيد",
  },
  variable: {
    en: "Variable — check the Tarsheed app",
    ar: "متغير — تحقق من تطبيق ترشيد",
  },
};

export const STATUS_LABELS: Record<StationStatus, { en: string; ar: string }> = {
  verified: { en: "Verified", ar: "تم التحقق" },
  unverified: { en: "Unverified", ar: "لم يتم التحقق" },
  "reported-broken": { en: "Reported broken", ar: "بلاغ عن عطل" },
};

export function isDcFast(station: Station): boolean {
  return (station.maxKw ?? 0) >= 50;
}

export function isAc(station: Station): boolean {
  return (station.maxKw ?? 0) < 50;
}

export function hasConnector(station: Station, type: ConnectorType): boolean {
  return station.connectors.some((c) => c.type === type);
}

export function googleMapsDirectionsUrl(station: Station): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;
}
