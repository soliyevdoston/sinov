# 宿 YADO — Yapon mehmonxonalari bron qilish platformasi

Noodatiy minimalistik (yapon *ma* 間 — bo'sh joy estetikasi) bron qilish sayti.
**Next.js** (frontend) + **NestJS** (backend).

## Ishga tushirish

```bash
npm run install:all   # barcha bog'liqliklar (root + backend + frontend)
npm run dev           # ikkalasini birga ishga tushiradi
```

- Web:  http://localhost:3002
- API:  http://localhost:4000/api

Alohida ishga tushirish:
```bash
npm run dev:api   # faqat NestJS  (port 4000)
npm run dev:web   # faqat Next.js (port 3002)
```

## Imkoniyatlar
- Mehmonxonalar ro'yxati + region/turi bo'yicha filtr (Ryokan / Onsen / Hotel)
- Mehmonxona sahifasi: xonalar, narxlar, qulayliklar
- Bron forma: sana, mehmonlar soni, **jonli bo'sh joy tekshiruvi**, narx hisobi
- Tasdiqlash sahifasi + bron kodi bo'yicha qidirish (`/manage`)
- Barcha tugmalar ishlaydi

## API
| Metod | Yo'l | Tavsif |
|------|------|--------|
| GET  | `/api/hotels` | ro'yxat (`?region=&kind=`) |
| GET  | `/api/hotels/regions` | regionlar |
| GET  | `/api/hotels/:id` | bitta mehmonxona |
| GET  | `/api/bookings/availability` | bo'sh joy (`?hotelId=&roomId=&checkIn=&checkOut=`) |
| POST | `/api/bookings` | bron yaratish |
| GET  | `/api/bookings/:code` | kod bo'yicha bron |

> Ma'lumotlar xotirada (in-memory) saqlanadi — DB sozlash shart emas, tez ishlaydi.
> Doimiy baza kerak bo'lsa, `bookings.service.ts` ni TypeORM/Prisma'ga ulash kifoya.
