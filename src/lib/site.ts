export const SITE = {
  name: 'DohaPulse',
  nameAr: 'نبض الدوحة',
  url: 'https://dohapulse.com',
  email: 'hello@dohapulse.com',
  tagline: { en: 'Charge smarter in Qatar', ar: 'اشحن بذكاء في قطر' },
  description: {
    en: 'The independent guide to driving electric in Qatar: public EV charging stations in Doha, Lusail, Al Rayyan, Al Wakrah and on the Salwa Road, charging costs in QAR, and what to do nearby while you charge.',
    ar: 'الدليل المستقل للسيارات الكهربائية في قطر: محطات الشحن العامة في الدوحة ولوسيل والريان والوكرة وطريق سلوى، وتكلفة الشحن بالريال القطري، وما يمكنك فعله بالقرب منها أثناء الشحن.',
  },
} as const;

export type Lang = 'en' | 'ar';

/** Prefix a path for the language: '/stations/' -> '/ar/stations/'. */
export const localePath = (lang: Lang, path: string) => (lang === 'ar' ? `/ar${path}` : path);

export const t = {
  en: {
    nav: { stations: 'Stations', guides: 'Guides', news: 'News', cost: 'Cost calculator', about: 'How we verify' },
    langSwitch: 'العربية',
    skip: 'Skip to content',
    search: 'Area, mall or station name',
    find: 'Find chargers',
    nearMe: 'Near me',
    allStations: 'See all stations',
    km: 'km',
  },
  ar: {
    nav: { stations: 'المحطات', guides: 'الأدلة', news: 'الأخبار', cost: 'حاسبة التكلفة', about: 'كيف نتحقق' },
    langSwitch: 'English',
    skip: 'انتقل إلى المحتوى',
    search: 'المنطقة أو المول أو اسم المحطة',
    find: 'ابحث عن شاحن',
    nearMe: 'بالقرب مني',
    allStations: 'كل المحطات',
    km: 'كم',
  },
} as const;
