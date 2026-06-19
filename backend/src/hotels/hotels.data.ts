export interface Room {
  id: string;
  type: string;
  typeJp: string;
  capacity: number;
  pricePerNight: number; // JPY
  total: number;
}

export interface Hotel {
  id: string;
  name: string;
  nameJp: string;
  region: string;
  regionJp: string;
  city: string;
  kind: 'Ryokan' | 'Hotel' | 'Onsen';
  rating: number;
  established: number;
  tagline: string;
  description: string;
  amenities: string[];
  fromPrice: number;
  tone: string; // hex accent used by the UI block
  kanji: string; // single glyph shown on the visual block
  image: string; // hero/listing photograph
  rooms: Room[];
}

export const HOTELS: Hotel[] = [
  {
    id: 'hoshi-no-yado',
    name: 'Hoshi no Yado',
    nameJp: '星の宿',
    region: 'Kyoto',
    regionJp: '京都',
    city: 'Higashiyama',
    kind: 'Ryokan',
    rating: 4.9,
    established: 1718,
    tagline: 'A lantern-lit machiya hidden in the eastern hills.',
    description:
      'Behind a noren curtain in the Higashiyama district, Hoshi no Yado keeps the slow rhythm of old Kyoto. Tatami rooms open onto a moss garden, and kaiseki is served course by course as the temple bells fade.',
    amenities: ['Private onsen', 'Kaiseki dinner', 'Tatami rooms', 'Garden view', 'Tea ceremony'],
    fromPrice: 38000,
    tone: '#1f3a34',
    kanji: '星',
    image: 'https://loremflickr.com/1600/1100/ryokan,room/?lock=11',
    rooms: [
      { id: 'tsuki', type: 'Garden Tatami', typeJp: '庭の間', capacity: 2, pricePerNight: 38000, total: 4 },
      { id: 'kaze', type: 'Corner Suite', typeJp: '角の間', capacity: 3, pricePerNight: 56000, total: 2 },
      { id: 'sora', type: 'Onsen Villa', typeJp: '離れ', capacity: 4, pricePerNight: 92000, total: 1 },
    ],
  },
  {
    id: 'shiosai',
    name: 'Shiosai',
    nameJp: '潮騒',
    region: 'Okinawa',
    regionJp: '沖縄',
    city: 'Onna',
    kind: 'Hotel',
    rating: 4.7,
    established: 2016,
    tagline: 'Concrete, coral, and the sound of the tide.',
    description:
      'A brutalist shell softened by the sea. Each room frames the East China Sea through a single wide aperture; nights end with awamori on the rooftop under a wide southern sky.',
    amenities: ['Ocean view', 'Infinity pool', 'Rooftop bar', 'Breakfast buffet', 'Bicycle rental'],
    fromPrice: 24000,
    tone: '#1d4e63',
    kanji: '潮',
    image: 'https://loremflickr.com/1600/1100/hotel,room/?lock=22',
    rooms: [
      { id: 'nami', type: 'Sea Room', typeJp: '海の部屋', capacity: 2, pricePerNight: 24000, total: 8 },
      { id: 'hama', type: 'Beach Suite', typeJp: '浜の間', capacity: 4, pricePerNight: 41000, total: 3 },
    ],
  },
  {
    id: 'yukiguni',
    name: 'Yukiguni',
    nameJp: '雪国',
    region: 'Nagano',
    regionJp: '長野',
    city: 'Hakuba',
    kind: 'Onsen',
    rating: 4.8,
    established: 1953,
    tagline: 'Hot springs at the foot of the northern Alps.',
    description:
      'When snow buries the valley, Yukiguni glows. Soak in open-air rotenburo as flakes fall, then return to a hearth and a pot of nabe. Mornings are for powder; evenings are for steam.',
    amenities: ['Rotenburo', 'Ski-in access', 'Hearth dining', 'Sake cellar', 'Heated floors'],
    fromPrice: 31000,
    tone: '#3a3550',
    kanji: '雪',
    image: 'https://loremflickr.com/1600/1100/ryokan,tatami/?lock=33',
    rooms: [
      { id: 'mine', type: 'Mountain Tatami', typeJp: '山の間', capacity: 2, pricePerNight: 31000, total: 6 },
      { id: 'taki', type: 'Rotenburo Room', typeJp: '露天の間', capacity: 2, pricePerNight: 49000, total: 3 },
      { id: 'mori', type: 'Family Lodge', typeJp: '家族棟', capacity: 5, pricePerNight: 72000, total: 2 },
    ],
  },
  {
    id: 'kawa-akari',
    name: 'Kawaakari',
    nameJp: '川明かり',
    region: 'Tokyo',
    regionJp: '東京',
    city: 'Yanaka',
    kind: 'Hotel',
    rating: 4.6,
    established: 2021,
    tagline: 'A quiet seam in the loud city.',
    description:
      'Tucked into the low-rise lanes of Yanaka, Kawaakari is the city held at arm’s length — paper screens, indirect light, and a small bar that knows your name by the second night.',
    amenities: ['City quiet', 'Craft cocktail bar', 'Late checkout', 'Workspace', 'Espresso bar'],
    fromPrice: 19000,
    tone: '#4a3328',
    kanji: '川',
    image: 'https://loremflickr.com/1600/1100/hotel,bedroom/?lock=44',
    rooms: [
      { id: 'roji', type: 'Lane Room', typeJp: '路地の間', capacity: 1, pricePerNight: 19000, total: 10 },
      { id: 'akari', type: 'Loft Room', typeJp: '中二階', capacity: 2, pricePerNight: 28000, total: 5 },
    ],
  },
  {
    id: 'mori-no-ne',
    name: 'Mori no Ne',
    nameJp: '森の音',
    region: 'Hokkaido',
    regionJp: '北海道',
    city: 'Niseko',
    kind: 'Ryokan',
    rating: 4.9,
    established: 1989,
    tagline: 'A wooden house listening to the forest.',
    description:
      'Cedar, birch, and silence. Mori no Ne sits in a stand of old trees where the only schedule is the light. Meals lean on Hokkaido’s farms; baths face the canopy.',
    amenities: ['Forest onsen', 'Farm kitchen', 'Wood sauna', 'Reading room', 'Stargazing deck'],
    fromPrice: 45000,
    tone: '#2c4a2e',
    kanji: '森',
    image: 'https://loremflickr.com/1600/1100/hotel,room/?lock=56',
    rooms: [
      { id: 'eda', type: 'Canopy Room', typeJp: '梢の間', capacity: 2, pricePerNight: 45000, total: 4 },
      { id: 'ne', type: 'Cabin Suite', typeJp: '離れ小屋', capacity: 4, pricePerNight: 78000, total: 2 },
    ],
  },
  {
    id: 'suna-to-sora',
    name: 'Suna to Sora',
    nameJp: '砂と空',
    region: 'Tottori',
    regionJp: '鳥取',
    city: 'Yumigahama',
    kind: 'Hotel',
    rating: 4.5,
    established: 2019,
    tagline: 'Where the dunes meet the open sky.',
    description:
      'A pale, sun-washed retreat beside Japan’s great dunes. Minimal rooms, long horizons, and a restaurant built around the day’s catch from the Sea of Japan.',
    amenities: ['Dune view', 'Open-air bath', 'Seafood kaiseki', 'Sunset terrace', 'Sandboarding'],
    fromPrice: 22000,
    tone: '#6b5536',
    kanji: '砂',
    image: 'https://loremflickr.com/1600/1100/hotel,suite/?lock=66',
    rooms: [
      { id: 'kaze2', type: 'Dune Room', typeJp: '砂丘の間', capacity: 2, pricePerNight: 22000, total: 7 },
      { id: 'hi', type: 'Horizon Suite', typeJp: '水平線の間', capacity: 3, pricePerNight: 39000, total: 2 },
    ],
  },
];
