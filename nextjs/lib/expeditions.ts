export interface CurrencyOption {
  code: string;
  symbol: string;
  rateToUSD: number;
}

export interface KailashRoute {
  id: string;
  title: string;
  badge: string;
  route: string;
  duration: string;
  priceUSD: number;
  image: string;
  summary: string;
  highlights: string[];
}

export interface IndianPackage {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  priceUSD: number;
  originalPriceUSD: number;
  badge: string;
  image: string;
  highlights: string[];
}

export interface ExpeditionTrek {
  id: string;
  title: string;
  region: string;
  durationDays: number;
  maxAltitudeMeters: number;
  difficulty: 'Moderate' | 'Challenging' | 'Strenuous';
  priceUSD: number;
  image: string;
  overview: string;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: 'INR', symbol: '₹', rateToUSD: 84.5 },
  { code: 'USD', symbol: '$', rateToUSD: 1 },
  { code: 'NPR', symbol: 'रू ', rateToUSD: 135.2 },
  { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
  { code: 'GBP', symbol: '£', rateToUSD: 0.79 },
  { code: 'AUD', symbol: 'A$', rateToUSD: 1.52 },
];

export const KAILASH_ROUTES: KailashRoute[] = [
  {
    id: 'overland-14d',
    title: '14-Day Kailash Mansarovar Yatra by Overland (via Kyirong)',
    badge: 'Most Popular Classic Pilgrimage',
    route: 'Kathmandu · Kyirong · Saga · Lake Mansarovar · Mount Kailash Kora · Kathmandu',
    duration: '14 Days / 13 Nights',
    priceUSD: 2450,
    image: '/images/kailash-mansarovar-dawn.jpg',
    summary:
      'Sacred overland pilgrimage to Mount Kailash (6,638m) and holy Lake Mansarovar (4,590m) with paced plateau acclimatization, VIP Tibet group visas, and a pure Sattvic Maharaj kitchen.',
    highlights: [
      'Complete 3-Day 52 km Kailash Parikrama via Dolma La Pass (5,630m)',
      'Holy Snan, Puja, and parikrama along turquoise Lake Mansarovar',
      'Pure vegetarian & Jain meals prepared fresh daily',
      'Dual pulse oximetry, Gamow hyperbaric bag & emergency oxygen',
    ],
  },
  {
    id: 'heli-11d',
    title: '11-Day VIP Helicopter Kailash Mansarovar Yatra (via Simikot)',
    badge: 'Fast VIP Route · Minimal Driving',
    route: 'Kathmandu · Nepalgunj · Simikot · Hilsa Helicopter · Purang · Mansarovar',
    duration: '11 Days / 10 Nights',
    priceUSD: 3450,
    image: '/images/langtang-glacial-lake.jpg',
    summary:
      'Bypass 1,200 km of rugged mountain roads via chartered helicopter transfers over western Nepal straight into the Purang–Mansarovar corridor.',
    highlights: [
      'Chartered helicopter flights Simikot to Hilsa border',
      'Ideal for senior citizens and executives with tight schedules',
      'Full 3-Day Kailash Kora + Mansarovar rituals included',
      'Dedicated medical safety kit & licensed Sherpa team',
    ],
  },
  {
    id: 'lapcha-8d',
    title: '8-Day Mount Kailash & Mansarovar Darshan (No Chinese Visa)',
    badge: '100% Nepal Territory · Zero Tibet Visa',
    route: 'Kathmandu · Nepalgunj · Simikot · Lapcha Syar Pass (5,133m)',
    duration: '8 Days / 7 Nights',
    priceUSD: 1850,
    image: '/images/thorong-la-pass.jpg',
    summary:
      'Unobstructed panoramic darshan of Mount Kailash and Lake Mansarovar directly from Lapcha Syar Pass in remote Humla, Nepal with zero Tibet visa hassles.',
    highlights: [
      'Guaranteed departures for Indian & international passport holders',
      'Clear panoramic darshan of sacred Kailash & Mansarovar',
      '4WD Humla expedition support & Sattvic mountain cuisine',
      'Morning Shiva Puja and Hawan facing the sacred peak',
    ],
  },
];

export const INDIAN_PACKAGES: IndianPackage[] = [
  {
    id: 'muktinath',
    title: 'Muktinath & Jomsom Sacred Darshan Tour',
    subtitle: 'Pokhara · Jomsom · Muktinath 108 Sacred Spouts · Tatopani Hot Springs',
    duration: '6 Days / 5 Nights',
    priceUSD: 399,
    originalPriceUSD: 420,
    badge: 'Families & Elders Favorite',
    image: '/images/kailash-mansarovar-dawn.jpg',
    highlights: [
      'VIP Muktinath Temple darshan & 108 stone spouts bath',
      'Pure vegetarian & Jain meals prepared daily',
      'Pokhara Phewa Lake & private AC transfers',
    ],
  },
  {
    id: 'pashupatinath-everest',
    title: 'Pashupatinath & Everest Panorama Luxury View',
    subtitle: 'Kathmandu Maha Aarti · Syangboche · Everest View Hotel · Boudhanath',
    duration: '7 Days / 6 Nights',
    priceUSD: 560,
    originalPriceUSD: 590,
    badge: 'Everest Without Harsh Trekking',
    image: '/images/pashupatinath-everest.jpg',
    highlights: [
      'Evening Maha Aarti coordination at Pashupatinath Temple',
      'Close-up mountain flight view of Everest, Lhotse & Ama Dablam',
      '24/7 Hindi & English speaking tour manager',
    ],
  },
];

export const FEATURED_TREKS: ExpeditionTrek[] = [
  {
    id: 'everest-base-camp',
    title: 'Everest Base Camp & Kala Patthar',
    region: 'Everest',
    durationDays: 14,
    maxAltitudeMeters: 5545,
    difficulty: 'Challenging',
    priceUSD: 1300,
    image: '/images/hero-everest-ridge.jpg',
    overview:
      'Medically monitored classic Khumbu expedition with paced acclimatization stops, twice-daily pulse oximetry tracking, and Kathmandu tele-doctor standby.',
  },
  {
    id: 'annapurna-circuit',
    title: 'Annapurna Circuit & Thorong La Pass',
    region: 'Annapurna',
    durationDays: 16,
    maxAltitudeMeters: 5416,
    difficulty: 'Challenging',
    priceUSD: 1005,
    image: '/images/thorong-la-pass.jpg',
    overview:
      'Traverse alpine valleys over Thorong La Pass into Muktinath sanctuary with doctor-guided Manang acclimatization and Tatopani recovery.',
  },
  {
    id: 'mardi-himal',
    title: 'Mardi Himal Ridge & Wellness Retreat',
    region: 'Annapurna',
    durationDays: 7,
    maxAltitudeMeters: 4500,
    difficulty: 'Moderate',
    priceUSD: 550,
    image: '/images/machhapuchhre.jpg',
    overview:
      'Quiet high-ridge ascent directly beneath Machhapuchhre concluding with Tibetan sound healing and Ayurvedic recovery in Pokhara.',
  },
  {
    id: 'manaslu-circuit',
    title: 'Manaslu Circuit Remote Expedition',
    region: 'Manaslu',
    durationDays: 15,
    maxAltitudeMeters: 5160,
    difficulty: 'Strenuous',
    priceUSD: 950,
    image: '/images/kailash-mansarovar-dawn.jpg',
    overview:
      'Restricted Tibetan-border conservation circuit crossing Larkya La Pass with full special permits, Sherpa guides, and emergency medical kits.',
  },
  {
    id: 'langtang-gosaikunda',
    title: 'Langtang Valley & Sacred Gosaikunda Lakes',
    region: 'Langtang',
    durationDays: 11,
    maxAltitudeMeters: 4773,
    difficulty: 'Moderate',
    priceUSD: 790,
    image: '/images/langtang-glacial-lake.jpg',
    overview:
      'Spectacular Tamang heritage corridor north of Kathmandu linking Kyanjin Ri glaciers with turquoise sacred alpine lakes.',
  },
  {
    id: 'upper-mustang',
    title: 'Upper Mustang Hidden Kingdom',
    region: 'Mustang',
    durationDays: 14,
    maxAltitudeMeters: 4230,
    difficulty: 'Moderate',
    priceUSD: 1795,
    image: '/images/kathmandu-heritage-stupa.jpg',
    overview:
      'Journey inside the walled Tibetan capital of Lo Manthang across ancient sky caves, red sandstone canyons, and monasteries.',
  },
];
