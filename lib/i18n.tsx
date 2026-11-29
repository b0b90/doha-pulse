"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "ar";

const STORAGE_KEY = "doha-pulse-lang";

type Dict = Record<string, { en: string; ar: string }>;

export const STRINGS: Dict = {
  tagline: {
    en: "Every EV charger in Doha, verified.",
    ar: "كل شواحن السيارات الكهربائية في الدوحة، بعد التحقق.",
  },
  navMap: { en: "Map", ar: "الخريطة" },
  navDirectory: { en: "Directory", ar: "الدليل" },
  navBlog: { en: "Blog", ar: "المدونة" },
  navTools: { en: "Tools", ar: "الأدوات" },
  navAdmin: { en: "Admin", ar: "الإدارة" },
  searchPlaceholder: {
    en: "Search stations, districts, operators…",
    ar: "ابحث عن محطة أو منطقة أو مشغّل…",
  },
  filterDcFast: { en: "DC fast (50 kW+)", ar: "شحن سريع (50 كيلوواط+)" },
  filterAc: { en: "AC", ar: "تيار متردد" },
  filterTesla: { en: "Tesla", ar: "تسلا" },
  filterIssues: { en: "Issues reported", ar: "بلاغات عن أعطال" },
  filterAllDistricts: { en: "All districts", ar: "كل المناطق" },
  filterAllConnectors: { en: "All connectors", ar: "كل الموصلات" },
  nearMe: { en: "Near me", ar: "بالقرب مني" },
  directions: { en: "Directions", ar: "الاتجاهات" },
  verified: { en: "Verified", ar: "تم التحقق" },
  unverified: { en: "Unverified", ar: "لم يتم التحقق" },
  reportedBroken: { en: "Reported broken", ar: "بلاغ عن عطل" },
  pricingFreeReported: {
    en: "Free (reported)",
    ar: "مجاني (حسب تقارير السائقين)",
  },
  pricingCheckApp: {
    en: "Check Tarsheed app",
    ar: "تحقق من تطبيق ترشيد",
  },
  pricingVariable: {
    en: "Variable — check the Tarsheed app",
    ar: "متغير — تحقق من تطبيق ترشيد",
  },
  sortPowerDesc: { en: "Fastest first", ar: "الأسرع أولاً" },
  sortPowerAsc: { en: "Slowest first", ar: "الأبطأ أولاً" },
  sortVerifiedFirst: { en: "Verified first", ar: "الموثّقة أولاً" },
  sortName: { en: "Name A–Z", ar: "الاسم أ–ي" },
  noStations: {
    en: "No stations match these filters.",
    ar: "لا توجد محطات تطابق هذه المرشّحات.",
  },
  clearFilters: { en: "Clear filters", ar: "مسح المرشّحات" },
  stationsFound: { en: "stations", ar: "محطة" },
  reportBroken: { en: "Report a problem", ar: "الإبلاغ عن مشكلة" },
  reportThanks: {
    en: "Thanks — your report is saved on this device. Driver reports are reviewed before a station is flagged.",
    ar: "شكراً — تم حفظ بلاغك على هذا الجهاز. تتم مراجعة بلاغات السائقين قبل وضع علامة على المحطة.",
  },
  approximatePin: {
    en: "Pin is approximate — the charger is in this area. Verify on site.",
    ar: "الموقع تقريبي — الشاحن في هذه المنطقة. تحقق عند الوصول.",
  },
  connectors: { en: "Connectors", ar: "الموصلات" },
  operator: { en: "Operator", ar: "المشغّل" },
  district: { en: "District", ar: "المنطقة" },
  address: { en: "Address", ar: "العنوان" },
  hours: { en: "Hours", ar: "أوقات العمل" },
  amenities: { en: "Amenities", ar: "المرافق" },
  notes: { en: "Notes", ar: "ملاحظات" },
  maxPower: { en: "Max power", ar: "أقصى قدرة" },
  reportedPower: { en: "Reported power", ar: "القدرة المُبلغ عنها" },
  notReported: { en: "Not reported yet", ar: "لم يتم الإبلاغ بعد" },
  notVerified: { en: "Not verified yet", ar: "لم يتم التحقق بعد" },
  footerNote: {
    en: "Doha Pulse is an independent directory. Charging data is verified against the Tarsheed app and driver reports — it is not affiliated with Kahramaa, Tesla, or any operator.",
    ar: "دوحة بلس دليل مستقل. يتم التحقق من بيانات الشحن عبر تطبيق ترشيد وتقارير السائقين — وهو غير تابع لكهرماء أو تسلا أو أي مشغّل.",
  },
  latestFromBlog: { en: "Latest from the blog", ar: "أحدث المقالات" },
  viewAll: { en: "View all", ar: "عرض الكل" },
  readMore: { en: "Read more", ar: "اقرأ المزيد" },
  backToDirectory: { en: "Back to directory", ar: "عودة إلى الدليل" },
  backToBlog: { en: "Back to blog", ar: "عودة إلى المدونة" },
  backToTools: { en: "Back to tools", ar: "عودة إلى الأدوات" },
};

export type StringKey = keyof typeof STRINGS;

interface LanguageContextValue {
  lang: Language;
  dir: "ltr" | "rtl";
  setLang: (lang: Language) => void;
  t: (key: StringKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Reads ?lang=ar|en from the URL on first load, then localStorage. */
function initialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "ar" || urlLang === "en") return urlLang;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "ar" || stored === "en") return stored;
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    setLangState(initialLanguage());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url.toString());
  }, []);

  const t = useCallback(
    (key: StringKey) => STRINGS[key][lang],
    [lang],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, t }),
    [lang, setLang, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

/** Non-hook helper for server components: resolves a bilingual label. */
export function pickLang(
  value: { en: string; ar: string },
  lang: Language,
): string {
  return value[lang];
}
