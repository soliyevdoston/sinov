// ─────────────────────────────────────────────────────────────
//  Demo ma'lumotlar — backend talab qilinmaydi.
//  Hammasi shu yerda, frontend ichida saqlanadi.
// ─────────────────────────────────────────────────────────────

export interface Room {
  id: string;
  type: string; // o'zbekcha nomi
  typeJp: string; // yaponcha nomi (kichik aksent)
  capacity: number;
  pricePerNight: number; // JPY
}

export interface Hotel {
  id: string;
  name: string;
  nameJp: string;
  region: string;
  city: string;
  kind: 'Ryokan' | 'Onsen' | 'Hotel';
  rating: number;
  established: number;
  tagline: string;
  description: string;
  amenities: string[];
  fromPrice: number;
  tone: string;
  image: string;
  rooms: Room[];
}

// Hero foni — haqiqiy mehmonxona xonasi
export const HERO_IMAGE =
  'https://cdn.worldota.net/t/1024x768/extranet/10/5f/105fa9ad7824fcd974531673ed5150a71895ebca.jpeg';

export const yen = (n: number) => '¥' + n.toLocaleString('en-US');

// Mehmonxona turi yorlig'i (o'zbekcha)
export const kindLabel = (kind: Hotel['kind']) =>
  kind === 'Hotel' ? 'Mehmonxona' : kind;

export const HOTELS: Hotel[] = [
  {
    id: 'hoshi-no-yado',
    name: 'Hoshi no Yado',
    nameJp: '星の宿',
    region: 'Kioto',
    city: 'Higashiyama',
    kind: 'Ryokan',
    rating: 4.9,
    established: 1718,
    tagline: 'Sharqiy tepaliklar orasiga yashiringan fonusli machiya.',
    description:
      'Higashiyama mahallasidagi noren parda ortida Hoshi no Yado qadimiy Kioto ohangini saqlaydi. Tatami xonalar moxli bog‘ga ochiladi, kaiseki esa ibodatxona qo‘ng‘iroqlari ohista o‘chgani sayin bosqichma-bosqich tortiladi.',
    amenities: [
      'Shaxsiy onsen',
      'Kaiseki kechki ovqat',
      'Tatami xonalar',
      'Bog‘ manzarasi',
      'Choy marosimi',
    ],
    fromPrice: 38000,
    tone: '#1f3a34',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'tsuki', type: 'Bog‘ tatami xonasi', typeJp: '庭の間', capacity: 2, pricePerNight: 38000 },
      { id: 'kaze', type: 'Burchak lyuks', typeJp: '角の間', capacity: 3, pricePerNight: 56000 },
      { id: 'sora', type: 'Onsen villa', typeJp: '離れ', capacity: 4, pricePerNight: 92000 },
    ],
  },
  {
    id: 'shiosai',
    name: 'Shiosai',
    nameJp: '潮騒',
    region: 'Okinava',
    city: 'Onna',
    kind: 'Hotel',
    rating: 4.7,
    established: 2016,
    tagline: 'Beton, marjon va to‘lqin shovqini.',
    description:
      'Dengiz yumshatgan brutalist qobiq. Har bir xona Sharqiy Xitoy dengizini keng oyna orqali ko‘rsatadi; kechalar tom ustida, keng janubiy osmon ostida awamori bilan yakunlanadi.',
    amenities: [
      'Dengiz manzarasi',
      'Cheksiz hovuz',
      'Tom usti bar',
      'Nonushta bufeti',
      'Velosiped ijarasi',
    ],
    fromPrice: 24000,
    tone: '#1d4e63',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'nami', type: 'Dengiz xonasi', typeJp: '海の部屋', capacity: 2, pricePerNight: 24000 },
      { id: 'hama', type: 'Plaj lyuks', typeJp: '浜の間', capacity: 4, pricePerNight: 41000 },
    ],
  },
  {
    id: 'yukiguni',
    name: 'Yukiguni',
    nameJp: '雪国',
    region: 'Nagano',
    city: 'Hakuba',
    kind: 'Onsen',
    rating: 4.8,
    established: 1953,
    tagline: 'Shimoliy Alp tog‘lari etagidagi issiq buloqlar.',
    description:
      'Qor vodiyni ko‘mganda Yukiguni nur sochadi. Qor uchqunlari yog‘ar ekan ochiq rotenburoda cho‘milib, so‘ng o‘choq va nabe qozoniga qaytasiz. Tonglar — qor uchun, kechalar — bug‘ uchun.',
    amenities: [
      'Ochiq havo issiq buloq',
      'Chang‘i yo‘lagi',
      'O‘choq oldida ovqat',
      'Sake omborxonasi',
      'Isitiladigan pol',
    ],
    fromPrice: 31000,
    tone: '#3a3550',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'mine', type: 'Tog‘ tatami xonasi', typeJp: '山の間', capacity: 2, pricePerNight: 31000 },
      { id: 'taki', type: 'Rotenburo xonasi', typeJp: '露天の間', capacity: 2, pricePerNight: 49000 },
      { id: 'mori', type: 'Oilaviy uy', typeJp: '家族棟', capacity: 5, pricePerNight: 72000 },
    ],
  },
  {
    id: 'kawa-akari',
    name: 'Kawaakari',
    nameJp: '川明かり',
    region: 'Tokio',
    city: 'Yanaka',
    kind: 'Hotel',
    rating: 4.6,
    established: 2021,
    tagline: 'Shovqinli shahar ichidagi sokin tirqish.',
    description:
      'Yanakaning past binoli ko‘chalariga yashiringan Kawaakari — shahar bir qadam narida ushlab turilgan: qog‘oz to‘siqlar, yumshoq yorug‘lik va ikkinchi kechadayoq ismingizni biladigan kichik bar.',
    amenities: [
      'Shahar sukunati',
      'Kokteyl bar',
      'Kech chiqish',
      'Ish maydoni',
      'Espresso bar',
    ],
    fromPrice: 19000,
    tone: '#4a3328',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'roji', type: 'Ko‘cha xonasi', typeJp: '路地の間', capacity: 1, pricePerNight: 19000 },
      { id: 'akari', type: 'Loft xona', typeJp: '中二階', capacity: 2, pricePerNight: 28000 },
    ],
  },
  {
    id: 'mori-no-ne',
    name: 'Mori no Ne',
    nameJp: '森の音',
    region: 'Xokkaydo',
    city: 'Niseko',
    kind: 'Ryokan',
    rating: 4.9,
    established: 1989,
    tagline: 'O‘rmonni tinglayotgan yog‘och uy.',
    description:
      'Sadr, qayin va sukunat. Mori no Ne faqat yorug‘lik jadval bo‘lgan qari daraxtlar orasida joylashgan. Taomlar Hokkaydo fermalariga tayanadi; hammomlar o‘rmon shoxlariga qaraydi.',
    amenities: [
      'O‘rmon onseni',
      'Ferma oshxonasi',
      'Yog‘och sauna',
      'Mutolaa xonasi',
      'Yulduz kuzatish maydoni',
    ],
    fromPrice: 45000,
    tone: '#2c4a2e',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'eda', type: 'Shox-shabba xonasi', typeJp: '梢の間', capacity: 2, pricePerNight: 45000 },
      { id: 'ne', type: 'Alohida uy lyuks', typeJp: '離れ小屋', capacity: 4, pricePerNight: 78000 },
    ],
  },
  {
    id: 'suna-to-sora',
    name: 'Suna to Sora',
    nameJp: '砂と空',
    region: 'Tottori',
    city: 'Yumigahama',
    kind: 'Hotel',
    rating: 4.5,
    established: 2019,
    tagline: 'Qumtepalar ochiq osmon bilan tutashgan joy.',
    description:
      'Yaponiyaning buyuk qumtepalari yonidagi oqish, quyoshda toblangan maskan. Sodda xonalar, uzoq ufqlar va Yaponiya dengizidan kunlik ovqat atrofida qurilgan restoran.',
    amenities: [
      'Qumtepa manzarasi',
      'Ochiq havo hammomi',
      'Dengiz kaiseki',
      'Quyosh botishi terassasi',
      'Sandbording',
    ],
    fromPrice: 22000,
    tone: '#6b5536',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1600&q=80&auto=format&fit=crop',
    rooms: [
      { id: 'kaze2', type: 'Qumtepa xonasi', typeJp: '砂丘の間', capacity: 2, pricePerNight: 22000 },
      { id: 'hi', type: 'Ufq lyuks', typeJp: '水平線の間', capacity: 3, pricePerNight: 39000 },
    ],
  },
];

export const getHotels = () => HOTELS;
export const getRegions = () => [...new Set(HOTELS.map((h) => h.region))];
export const getHotel = (id: string) => HOTELS.find((h) => h.id === id);
