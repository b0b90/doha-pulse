/** Licensed venue photos (Wikimedia Commons), self-hosted. Venue, not charger. */
export interface StationImage {
  src: string;
  artist: string;
  licence: string;
  licenceUrl: string;
  filePage: string;
  venue: { en: string; ar: string };
}

export const STATION_IMAGES: Record<string, StationImage> = {
  'katara-cultural-village': {
    src: '/images/stations/katara-cultural-village.webp', artist: 'Zairon',
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Katara_Cultural_Village_Katara_Mosque_Exterior_13.jpg',
    venue: { en: 'Katara Cultural Village', ar: 'كتارا – القرية الثقافية' },
  },
  'the-pearl-medina-centrale': {
    src: '/images/stations/the-pearl-medina-centrale.webp', artist: 'km2bp @ Mapillary.com',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Plaza_with_benches_at_The_Pearl_Qatar.jpg',
    venue: { en: 'The Pearl', ar: 'اللؤلؤة' },
  },
  'lusail-boulevard': {
    src: '/images/stations/lusail-boulevard.webp', artist: 'Djawed_vlog',
    licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:View_of_Lusail_Plaza_Towers_from_Lusail_Boulevard.png',
    venue: { en: 'Lusail Boulevard', ar: 'بوليفارد لوسيل' },
  },
  'kahramaa-solar-pv-mesaimeer': {
    src: '/images/stations/kahramaa-solar-pv-mesaimeer.webp', artist: 'vxr7475',
    licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Mesaimeer,_Doha,_Qatar_-_panoramio_(1).jpg',
    venue: { en: 'Mesaimeer area', ar: 'منطقة مسيمير' },
  },
  'msheireb-downtown-doha': {
    src: '/images/stations/msheireb-downtown-doha.webp', artist: 'Michael Coghlan @ Flickr',
    licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Msheireb_Downtown_Doha_tram_at_night.jpg',
    venue: { en: 'Msheireb Downtown Doha', ar: 'مشيرب قلب الدوحة' },
  },
  'souq-waqif-car-park': {
    src: '/images/stations/souq-waqif-car-park.webp', artist: 'Diego Delso',
    licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_107.JPG',
    venue: { en: 'Souq Waqif', ar: 'سوق واقف' },
  },
  'hamad-international-airport-east-car-park': {
    src: '/images/stations/hamad-international-airport-east-car-park.webp', artist: 'Deerpeter – Stadsfotos.nl',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    filePage: 'https://commons.wikimedia.org/wiki/File:The_Orchard_-_Hamad_International_Airport.jpg',
    venue: { en: 'Hamad International Airport', ar: 'مطار حمد الدولي' },
  },
  'legtaifiya-metro-station': {
    src: '/images/stations/legtaifiya-metro-station.webp', artist: 'A.Savin',
    licence: 'FAL', licenceUrl: 'https://artlibre.org/licence/lal/en/',
    filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_Legtaifiya_metro_station_asv2024-10_img2.jpg',
    venue: { en: 'Legtaifiya Metro Station', ar: 'محطة مترو لقطيفية' },
  },
  'qatar-university-metro-park-ride': {
    src: '/images/stations/qatar-university-metro-park-ride.webp', artist: 'Sky2105',
    licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_University.Campus.jpg',
    venue: { en: 'Qatar University campus, near the metro station', ar: 'حرم جامعة قطر، قرب محطة المترو' },
  },
  'place-vendome-mall-lusail': {
    src: '/images/stations/place-vendome-mall-lusail.webp', artist: 'Sonse @ Flickr',
    licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Place_Vendome_shopping_mall_in_Lusail.jpg',
    venue: { en: 'Place Vendôme Mall, Lusail', ar: 'بلاس فاندوم، لوسيل' },
  },
  'darb-al-andalus-monoprix-parking': {
    src: '/images/stations/darb-al-andalus-monoprix-parking.webp', artist: 'km2bp @ Mapillary.com',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Monoprix_at_Medina_Centrale_in_The_Pearl_Qatar.jpg',
    venue: { en: 'Monoprix, Medina Centrale, The Pearl', ar: 'مونوبري، ميدينا سنترال، اللؤلؤة' },
  },
  'tesla-supercharger-doha-festival-city': {
    src: '/images/stations/doha-festival-city.webp', artist: 'Preacher lad',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Festival_City_(2).jpg',
    venue: { en: 'Doha Festival City', ar: 'دوحة فيستيفال سيتي' },
  },
  'doha-festival-city-kahramaa': {
    src: '/images/stations/doha-festival-city.webp', artist: 'Preacher lad',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Festival_City_(2).jpg',
    venue: { en: 'Doha Festival City', ar: 'دوحة فيستيفال سيتي' },
  },
  'mall-of-qatar': {
    src: '/images/stations/mall-of-qatar.webp', artist: 'Preacher lad',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Mall_of_Qatar_(3).jpg',
    venue: { en: 'Mall of Qatar', ar: 'قطر مول' },
  },
  'qatar-national-library': {
    src: '/images/stations/qatar-national-library.webp', artist: 'Abdulmutallib1111',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_National_Library-03.jpg',
    venue: { en: 'Qatar National Library', ar: 'مكتبة قطر الوطنية' },
  },
  'doha-corniche-mia-park': {
    src: '/images/hero/doha-2.webp', artist: 'A.Savin',
    licence: 'FAL', licenceUrl: 'http://artlibre.org/licence/lal/en',
    filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_Doha_Corniche_asv2024-10_img7.jpg',
    venue: { en: 'Doha Corniche', ar: 'كورنيش الدوحة' },
  },
  'museum-of-islamic-art': {
    src: '/images/hero/doha-5.webp', artist: 'LBM1948',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha,_Museo_de_Arte_Isl%C3%A1mico_05.jpg',
    venue: { en: 'Museum of Islamic Art', ar: 'متحف الفن الإسلامي' },
  },
  'lusail-marina-promenade': {
    src: '/images/hero/doha-6.webp', artist: 'km2bp @ Mapillary.com',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Lusail_skyline_with_the_Lusail_Marina_Iconic_Development_in_the_center.jpg',
    venue: { en: 'Lusail skyline', ar: 'أفق لوسيل' },
  },
};

/** Additional gallery photos per station (same licensing rules as above). */
export const STATION_GALLERY_EXTRA: Record<string, StationImage[]> = {
  'katara-cultural-village': [
    {
      src: '/images/stations/katara-cultural-village-2.webp', artist: 'Zairon',
      licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Katara_Cultural_Village_Katara_Square_2.jpg',
      venue: { en: 'Katara Cultural Village', ar: 'كتارا – القرية الثقافية' },
    },
    {
      src: '/images/stations/katara-cultural-village-3.webp', artist: 'Zairon',
      licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Katara_Cultural_Village_Katara_Square_4.jpg',
      venue: { en: 'Katara Cultural Village', ar: 'كتارا – القرية الثقافية' },
    },
  ],
  'the-pearl-medina-centrale': [
    {
      src: '/images/stations/the-pearl-medina-centrale-2.webp', artist: 'km2bp @ Mapillary.com',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Landscaping_near_Sevilla_Street_at_Medina_Centrale_in_The_Pearl-Qatar.jpg',
      venue: { en: 'Medina Centrale, The Pearl', ar: 'ميدينا سنترال، اللؤلؤة' },
    },
    {
      src: '/images/stations/the-pearl-medina-centrale-3.webp', artist: 'km2bp @ Mapillary.com',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Fountain_at_Alhambra_Plaza_of_Medina_Centrale_in_The_Pearl.jpg',
      venue: { en: 'Medina Centrale, The Pearl', ar: 'ميدينا سنترال، اللؤلؤة' },
    },
  ],
  'lusail-boulevard': [
    {
      src: '/images/stations/lusail-boulevard-2.webp', artist: 'Travel with Nibedit @ YouTube',
      licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Lusail_Plaza_Towers_in_2022.png',
      venue: { en: 'Lusail Plaza Towers, Lusail Boulevard area', ar: 'أبراج لوسيل بلازا، منطقة بوليفارد لوسيل' },
    },
  ],
  'kahramaa-solar-pv-mesaimeer': [
    {
      src: '/images/stations/kahramaa-solar-pv-mesaimeer-2.webp', artist: 'bobbyqat @ Mapillary.com',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:View_of_Al_Maamoura_from_Mesaimeer_Road.jpg',
      venue: { en: 'Mesaimeer area', ar: 'منطقة مسيمير' },
    },
  ],
  'msheireb-downtown-doha': [
    {
      src: '/images/stations/msheireb-downtown-doha-2.webp', artist: 'A.Savin',
      licence: 'FAL', licenceUrl: 'http://artlibre.org/licence/lal/en',
      filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_View_from_The_Town_Msheireb_in_Doha_asv2024-10_img2.jpg',
      venue: { en: 'Msheireb Downtown Doha', ar: 'مشيرب قلب الدوحة' },
    },
    {
      src: '/images/stations/msheireb-downtown-doha-3.webp', artist: 'bobbyqat @ Mapillary.com',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Musheireb_downtown_on_Abdullah_Bin_Thani_Street_in_2021.jpg',
      venue: { en: 'Msheireb Downtown Doha', ar: 'مشيرب قلب الدوحة' },
    },
  ],
  'souq-waqif-car-park': [
    {
      src: '/images/stations/souq-waqif-car-park-2.webp', artist: 'Adam Jones from Kelowna, BC, Canada',
      licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Architectural_Detail_-_Souq_Waqif_-_Doha_-_Qatar_-_01_(34452355192).jpg',
      venue: { en: 'Souq Waqif', ar: 'سوق واقف' },
    },
    {
      src: '/images/stations/souq-waqif-car-park-3.webp', artist: 'Michael Coghlan @ Flickr',
      licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Crowd_waiting_for_the_Ramadan_cannon_at_Souq_Waqif_in_Doha.jpg',
      venue: { en: 'Souq Waqif', ar: 'سوق واقف' },
    },
  ],
  'hamad-international-airport-east-car-park': [
    {
      src: '/images/stations/hamad-international-airport-east-car-park-2.webp', artist: 'Davide Mauro',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Hamad_International_Airport.jpg',
      venue: { en: 'Hamad International Airport', ar: 'مطار حمد الدولي' },
    },
    {
      src: '/images/stations/hamad-international-airport-east-car-park-3.webp', artist: 'Slyronit',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Hamad_International_Airport_2.jpg',
      venue: { en: 'Hamad International Airport', ar: 'مطار حمد الدولي' },
    },
  ],
  'legtaifiya-metro-station': [
    {
      src: '/images/stations/legtaifiya-metro-station-2.webp', artist: 'A.Savin',
      licence: 'FAL', licenceUrl: 'http://artlibre.org/licence/lal/en',
      filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_Legtaifiya_metro_station_asv2024-10_img4.jpg',
      venue: { en: 'Legtaifiya Metro Station', ar: 'محطة مترو لقطيفية' },
    },
    {
      src: '/images/stations/legtaifiya-metro-station-3.webp', artist: 'A.Savin',
      licence: 'FAL', licenceUrl: 'http://artlibre.org/licence/lal/en',
      filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_Legtaifiya_metro_station_asv2024-10_img3.jpg',
      venue: { en: 'Legtaifiya Metro Station', ar: 'محطة مترو لقطيفية' },
    },
  ],
  'place-vendome-mall-lusail': [
    {
      src: '/images/stations/place-vendome-mall-lusail-2.webp', artist: 'Travel with Nibedit @ YouTube',
      licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Lusail_and_Place_Vendome_Mall_in_2022.png',
      venue: { en: 'Place Vendôme Mall, Lusail', ar: 'بلاس فاندوم، لوسيل' },
    },
  ],
  'darb-al-andalus-monoprix-parking': [
    {
      src: '/images/stations/darb-al-andalus-monoprix-parking-2.webp', artist: 'km2bp @ Mapillary.com',
      licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      filePage: 'https://commons.wikimedia.org/wiki/File:Souq_Al_Medina_at_Medina_Centrale_in_The_Pearl_Qatar.jpg',
      venue: { en: 'Medina Centrale, The Pearl', ar: 'ميدينا سنترال، اللؤلؤة' },
    },
  ],
};

/** All venue photos for a station: card/header image first, then extras. */
export const galleryFor = (slug: string): StationImage[] => [
  ...(STATION_IMAGES[slug] ? [STATION_IMAGES[slug]] : []),
  ...(STATION_GALLERY_EXTRA[slug] ?? []),
];

/** Licensed Doha hero panorama photos (Wikimedia Commons). */
export const HERO_IMAGES: StationImage[] = [
  {
    src: '/images/hero/doha-1.webp', artist: 'Nmnogueira',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha_West_Bay_skyline_by_night_(cropped).jpg',
    venue: { en: 'West Bay skyline', ar: 'أفق الخليج الغربي' },
  },
  {
    src: '/images/hero/doha-2.webp', artist: 'A.Savin',
    licence: 'FAL', licenceUrl: 'http://artlibre.org/licence/lal/en',
    filePage: 'https://commons.wikimedia.org/wiki/File:Qatar_Doha_Corniche_asv2024-10_img7.jpg',
    venue: { en: 'Doha Corniche', ar: 'كورنيش الدوحة' },
  },
  {
    src: '/images/hero/doha-3.webp', artist: 'Zairon',
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha_Katara_Cultural_Village_Golden_Mosque_Exterior_02.jpg',
    venue: { en: 'Katara Cultural Village', ar: 'الحي الثقافي كتارا' },
  },
  {
    src: '/images/hero/doha-4.webp', artist: 'Diego Delso',
    licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_84.JPG',
    venue: { en: 'Souq Waqif', ar: 'سوق واقف' },
  },
  {
    src: '/images/hero/doha-5.webp', artist: 'LBM1948',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Doha,_Museo_de_Arte_Isl%C3%A1mico_05.jpg',
    venue: { en: 'Museum of Islamic Art', ar: 'متحف الفن الإسلامي' },
  },
  {
    src: '/images/hero/doha-6.webp', artist: 'km2bp @ Mapillary.com',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    filePage: 'https://commons.wikimedia.org/wiki/File:Lusail_skyline_with_the_Lusail_Marina_Iconic_Development_in_the_center.jpg',
    venue: { en: 'Lusail skyline', ar: 'أفق لوسيل' },
  },
];

/** Resolve a guide/news cover: station slug, or a direct /images/... path. */
export const coverImage = (cover?: string): StationImage | undefined => {
  if (!cover) return undefined;
  if (STATION_IMAGES[cover]) return STATION_IMAGES[cover];
  return [...Object.values(STATION_IMAGES), ...HERO_IMAGES].find((i) => i.src === cover)
    ?? { src: cover, artist: '', licence: '', licenceUrl: '', filePage: '', venue: { en: 'Doha', ar: 'الدوحة' } };
};

/** Real pixel dimensions of the self-hosted WebP files (measured, not guessed). */
export const IMAGE_DIMS: Record<string, [number, number]> = {"/images/hero/doha-1.webp": [1600, 823], "/images/hero/doha-2.webp": [1600, 900], "/images/hero/doha-3.webp": [1600, 890], "/images/hero/doha-4.webp": [1600, 957], "/images/hero/doha-5.webp": [1600, 565], "/images/hero/doha-6.webp": [1600, 1118], "/images/stations/darb-al-andalus-monoprix-parking-2.webp": [900, 1200], "/images/stations/darb-al-andalus-monoprix-parking.webp": [1200, 838], "/images/stations/doha-festival-city.webp": [1200, 672], "/images/stations/hamad-international-airport-east-car-park-2.webp": [1200, 660], "/images/stations/hamad-international-airport-east-car-park-3.webp": [1200, 900], "/images/stations/hamad-international-airport-east-car-park.webp": [1200, 676], "/images/stations/kahramaa-solar-pv-mesaimeer-2.webp": [1200, 781], "/images/stations/kahramaa-solar-pv-mesaimeer.webp": [1200, 900], "/images/stations/katara-cultural-village-2.webp": [1200, 839], "/images/stations/katara-cultural-village-3.webp": [1200, 782], "/images/stations/katara-cultural-village.webp": [1200, 902], "/images/stations/legtaifiya-metro-station-2.webp": [1200, 675], "/images/stations/legtaifiya-metro-station-3.webp": [1200, 799], "/images/stations/legtaifiya-metro-station.webp": [1200, 675], "/images/stations/lusail-boulevard-2.webp": [1200, 675], "/images/stations/lusail-boulevard.webp": [1200, 675], "/images/stations/mall-of-qatar.webp": [1200, 900], "/images/stations/msheireb-downtown-doha-2.webp": [1200, 750], "/images/stations/msheireb-downtown-doha-3.webp": [1200, 769], "/images/stations/msheireb-downtown-doha.webp": [1200, 820], "/images/stations/place-vendome-mall-lusail-2.webp": [1200, 675], "/images/stations/place-vendome-mall-lusail.webp": [1200, 771], "/images/stations/qatar-national-library.webp": [1200, 800], "/images/stations/qatar-university-metro-park-ride.webp": [1200, 960], "/images/stations/souq-waqif-car-park-2.webp": [1200, 900], "/images/stations/souq-waqif-car-park-3.webp": [1200, 675], "/images/stations/souq-waqif-car-park.webp": [1200, 888], "/images/stations/the-pearl-medina-centrale-2.webp": [1200, 900], "/images/stations/the-pearl-medina-centrale-3.webp": [1200, 900], "/images/stations/the-pearl-medina-centrale.webp": [1200, 838]};

/** Responsive variants generated at 480w/800w next to each original. */
export const variantSrc = (src: string, w: 480 | 800) => src.replace(/\.webp$/, `-${w}.webp`);
export const srcsetFor = (src: string) =>
  `${variantSrc(src, 480)} 480w, ${variantSrc(src, 800)} 800w, ${src} ${(IMAGE_DIMS[src]?.[0] ?? 1200)}w`;
export const dimsFor = (src: string): [number, number] => IMAGE_DIMS[src] ?? [1200, 800];

/** Alias matching the upstream responsive-image helper name. */
export const srcset = srcsetFor;
