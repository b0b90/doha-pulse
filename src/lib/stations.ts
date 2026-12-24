import raw from '../data/stations.json';
import type { Lang } from './site';

/**
 * Honesty rules:
 * - never invent a price, connector count or kW: unknown values stay null
 * - `listed` = confirmed from official or driver sources on `sourceChecked`
 * - `fieldVisit` = ISO date of our own in-person check (null until visited)
 * - `coordsApproximate` = pin is the landmark, not the exact charger bay
 */
export type ConnectorType = 'CCS2' | 'Type 2' | 'CHAdeMO' | 'Type 1' | 'Tesla' | 'Combo (CCS)';
export type Pricing = 'free-reported' | 'check-tarsheed-app' | 'check-app' | 'complimentary-reported';
export type Status = 'listed' | 'unverified' | 'reported-broken';

/** Venue facilities, populated only from citable official/public sources.
 *  null / missing = not confirmed; never guess a phone, hours or feature. */
export interface Facilities {
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  hours?: string | null;
  wheelchair?: boolean | null;
  parking?: boolean | string | null;
  covered?: boolean | null;
  toilets?: boolean | null;
  food?: boolean | null;
  wifi?: boolean | null;
  payment?: string | null;
  accessNotes?: string | null;
  accessNotesAr?: string | null;
}

export interface Station {
  id: string;
  slug: string;
  name: { en: string; ar: string };
  district: string;
  districtAr?: string;
  operator: string;
  address: string;
  lat: number;
  lng: number;
  coordsApproximate: boolean;
  connectors: { type: ConnectorType; count: number | null; kw: number }[];
  maxKw: number | null;
  reportedKw: number | null;
  pricing: Pricing;
  status: Status;
  amenities: string[];
  hours: string | null;
  notes: string;
  notesAr?: string;
  sourceUrl?: string;
  sourceName?: { en: string; ar: string };
  areaTag: 'mall' | 'metro' | 'airport' | 'landmark' | 'public' | 'petrol' | 'parking';
  facilities?: Facilities;
  facilitiesSource?: string;
  facilitiesSources?: string[];
  fieldVisit: string | null;
  sourceChecked: string;
  /** Rating/plug appear in directories but in no official source found. */
  powerUnverified?: boolean;
  plugUnverified?: boolean;
  plugCount?: number;
}

export const stations: Station[] = (raw as { stations: Station[] }).stations
  .slice()
  .sort((a, b) => (b.maxKw ?? 0) - (a.maxKw ?? 0));

export const isFast = (s: Station) => (s.maxKw ?? 0) >= 50;

export const STATUS: Record<Status, { en: string; ar: string; tone: 'ok' | 'warn' | 'down' }> = {
  listed: { en: 'Listed', ar: 'مدرجة', tone: 'ok' },
  unverified: { en: 'Not yet confirmed', ar: 'غير مؤكدة بعد', tone: 'warn' },
  'reported-broken': { en: 'Drivers report faults', ar: 'أعطال حسب السائقين', tone: 'down' },
};

export const PRICING: Record<Pricing, { en: string; ar: string }> = {
  'free-reported': { en: 'Free (reported by drivers)', ar: 'مجاني (حسب السائقين)' },
  'check-tarsheed-app': { en: 'Price shown in the Tarsheed app', ar: 'السعر في تطبيق ترشيد' },
  'check-app': { en: 'Price not published — check the operator app', ar: 'السعر غير منشور — تحقق من تطبيق المشغل' },
  'complimentary-reported': { en: 'Complimentary at launch (Dec 2022) — check current terms in the app', ar: 'كان مجانيًا عند الإطلاق (ديسمبر 2022) — تحقق من الشروط الحالية في التطبيق' },
};

export const AREA: Record<Station['areaTag'], { en: string; ar: string }> = {
  mall: { en: 'Mall', ar: 'مول' },
  metro: { en: 'Metro park and ride', ar: 'موقف المترو' },
  airport: { en: 'Airport', ar: 'المطار' },
  landmark: { en: 'Landmark', ar: 'معلم' },
  public: { en: 'Public building', ar: 'مبنى حكومي' },
  petrol: { en: 'Petrol station', ar: 'محطة وقود' },
  parking: { en: 'Car park', ar: 'موقف سيارات' },
};

export const speedLabel = (s: Station, lang: Lang) => {
  if (s.maxKw == null) return lang === 'ar' ? 'القدرة غير مؤكدة' : 'Power not confirmed';
  const kind = isFast(s) ? (lang === 'ar' ? 'سريع DC' : 'Fast DC') : 'AC';
  const unverified = s.powerUnverified ? (lang === 'ar' ? ' (غير مؤكدة رسميًا)' : ' (unverified)') : '';
  return `${kind} · ${s.maxKw} kW${unverified}`;
};

export const navigateUrl = (s: Station) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;

/** Great-circle distance in km. */
export const distanceKm = (a: Station, b: Station) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const dLat = r(b.lat - a.lat);
  const dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};

export const nearest = (s: Station, n = 3) =>
  stations
    .filter((o) => o.slug !== s.slug)
    .map((o) => ({ station: o, km: distanceKm(s, o) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n);

export const fmtDate = (iso: string | Date, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-QA' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Qatar',
  });

export const AMENITY: Record<string, string> = {
  Airport: 'المطار', 'Cultural venues': 'مرافق ثقافية', Dining: 'مطاعم', Marina: 'مرسى',
  'Metro nearby': 'مترو قريب', 'Metro station': 'محطة مترو', Park: 'حديقة', 'Park and ride': 'اركن واركب',
  Parking: 'مواقف', 'Public building': 'مبنى حكومي', Restrooms: 'دورات مياه', Shopping: 'تسوق',
  'Solar powered': 'طاقة شمسية', Souq: 'سوق', 'Petrol station': 'محطة وقود',
};
export const amenityLabel = (a: string, lang: Lang) => (lang === 'ar' ? AMENITY[a] ?? a : a);

export const districtLabel = (s: Station, lang: Lang) =>
  lang === 'ar' ? (s.districtAr ?? s.district) : s.district;
export const notesLabel = (s: Station, lang: Lang) =>
  lang === 'ar' ? (s.notesAr ?? s.notes) : s.notes;
