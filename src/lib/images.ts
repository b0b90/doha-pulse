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
};
