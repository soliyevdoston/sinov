'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Hotel, Room, yen } from '../lib/api';

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function nights(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 1;
  const a = new Date(checkIn + 'T00:00:00Z').getTime();
  const b = new Date(checkOut + 'T00:00:00Z').getTime();
  const n = Math.round((b - a) / 86_400_000);
  return n > 0 ? n : 1;
}

export function BookingForm({ hotel, room }: { hotel: Hotel; room: Room }) {
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [checkIn, setCheckIn] = useState(todayISO(7));
  const [checkOut, setCheckOut] = useState(todayISO(9));
  const [guests, setGuests] = useState(2);
  const [done, setDone] = useState(false);
  const [code, setCode] = useState('');

  const n = nights(checkIn, checkOut);
  const total = useMemo(() => n * room.pricePerNight, [n, room]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // Demo: backend yo'q — buyurtma shu yerda "qabul qilinadi"
    const c =
      'YAD-' +
      Math.floor(1000 + Math.random() * 9000).toString();
    setCode(c);
    setDone(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Muvaffaqiyat holati ──────────────────────────────────
  if (done) {
    return (
      <section className="confirm">
        <div className="seal jp pop">✓</div>
        <h1>Buyurtma berildi</h1>
        <div className="code">{code}</div>
        <p
          style={{
            color: 'var(--ink-soft)',
            marginTop: 16,
            maxWidth: '46ch',
            marginInline: 'auto',
          }}
        >
          Rahmat{guestName ? `, ${guestName}` : ''}! Buyurtmangiz qabul qilindi.
          Tasdiq ma‘lumotlari{contact ? ` (${contact})` : ''} orqali
          yuboriladi. Kelishda ushbu kodni ko‘rsating.
        </p>

        <div className="confirm-card">
          <div className="sline">
            <span className="sl">Maskan</span>
            <span>{hotel.name}</span>
          </div>
          <div className="sline">
            <span className="sl">Xona</span>
            <span>{room.type}</span>
          </div>
          <div className="sline">
            <span className="sl">Manzil</span>
            <span>
              {hotel.city}, {hotel.region}
            </span>
          </div>
          <div className="sline">
            <span className="sl">Sana</span>
            <span>
              {checkIn} → {checkOut} · {n} kecha
            </span>
          </div>
          <div className="sline">
            <span className="sl">Mehmonlar</span>
            <span>{guests}</span>
          </div>
          <div className="stotal">
            <span className="label">Jami</span>
            <span className="t">{yen(total)}</span>
          </div>
        </div>

        <div
          style={{
            marginTop: 32,
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/" className="btn">
            ← Bosh sahifa
          </Link>
          <Link href={`/hotels/${hotel.id}`} className="btn ghost">
            Maskanga qaytish
          </Link>
        </div>
      </section>
    );
  }

  // ── Buyurtma formasi ─────────────────────────────────────
  return (
    <form className="form-grid" onSubmit={submit}>
      <div>
        <div className="field">
          <label>To‘liq ism</label>
          <input
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Ismingiz"
          />
        </div>

        <div className="field">
          <label>Telefon yoki email</label>
          <input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+998 90 123 45 67"
          />
        </div>

        <div className="field">
          <div className="row">
            <div>
              <label>Kelish sanasi</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div>
              <label>Ketish sanasi</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="field">
          <label>Mehmonlar ({room.capacity} kishigacha)</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          >
            {Array.from({ length: room.capacity }, (_, i) => i + 1).map((g) => (
              <option key={g} value={g}>
                {g} kishi
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-lg" type="submit">
          Buyurtma berish →
        </button>
        <p
          style={{
            marginTop: 14,
            fontSize: '0.85rem',
            color: 'var(--ink-faint)',
          }}
        >
          Hozircha to‘lov talab qilinmaydi — to‘lov kelganda amalga oshiriladi.
        </p>
      </div>

      <aside className="summary">
        <h3>{hotel.name}</h3>
        <div className="s-jp jp">
          {hotel.nameJp} · {room.typeJp}
        </div>

        <div style={{ marginTop: 24 }}>
          <div className="sline">
            <span className="sl">Xona</span>
            <span>{room.type}</span>
          </div>
          <div className="sline">
            <span className="sl">Manzil</span>
            <span>
              {hotel.city}, {hotel.region}
            </span>
          </div>
          <div className="sline">
            <span className="sl">Sana</span>
            <span>
              {checkIn} → {checkOut}
            </span>
          </div>
          <div className="sline">
            <span className="sl">
              {yen(room.pricePerNight)} × {n} kecha
            </span>
            <span>{yen(total)}</span>
          </div>
        </div>

        <div className="stotal">
          <span className="label">Jami</span>
          <span className="t">{yen(total)}</span>
        </div>
      </aside>
    </form>
  );
}
