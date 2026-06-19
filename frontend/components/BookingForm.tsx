'use client';

import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Hotel, Room, API, yen } from '../lib/api';

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function nights(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(checkIn + 'T00:00:00Z').getTime();
  const b = new Date(checkOut + 'T00:00:00Z').getTime();
  const n = Math.round((b - a) / 86_400_000);
  return n > 0 ? n : 0;
}

export function BookingForm({ hotel, room }: { hotel: Hotel; room: Room }) {
  const router = useRouter();
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState(todayISO(7));
  const [checkOut, setCheckOut] = useState(todayISO(9));
  const [guests, setGuests] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [avail, setAvail] = useState<{
    remaining: number;
    available: boolean;
  } | null>(null);

  const n = nights(checkIn, checkOut);
  const total = useMemo(() => n * room.pricePerNight, [n, room]);

  // live availability whenever dates change
  useEffect(() => {
    let cancelled = false;
    if (n < 1) {
      setAvail(null);
      return;
    }
    const q = new URLSearchParams({
      hotelId: hotel.id,
      roomId: room.id,
      checkIn,
      checkOut,
    });
    fetch(`${API}/bookings/availability?${q.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setAvail(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hotel.id, room.id, checkIn, checkOut, n]);

  const canSubmit =
    guestName.trim() &&
    /\S+@\S+\.\S+/.test(email) &&
    n >= 1 &&
    guests >= 1 &&
    guests <= room.capacity &&
    avail?.available !== false &&
    !submitting;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotelId: hotel.id,
          roomId: room.id,
          guestName: guestName.trim(),
          email: email.trim(),
          checkIn,
          checkOut,
          guests,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          Array.isArray(data?.message)
            ? data.message.join(', ')
            : data?.message ?? 'Booking failed',
        );
      }
      router.push(`/booking/${data.code}`);
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong');
      setSubmitting(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div>
        {error && <div className="notice err">{error}</div>}

        <div className="field">
          <label>Full name</label>
          <input
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Yamada Tarō"
            required
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="field">
          <div className="row">
            <div>
              <label>Check in</label>
              <input
                type="date"
                min={todayISO()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div>
              <label>Check out</label>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="field">
          <label>Guests (max {room.capacity})</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          >
            {Array.from({ length: room.capacity }, (_, i) => i + 1).map(
              (g) => (
                <option key={g} value={g}>
                  {g} {g > 1 ? 'guests' : 'guest'}
                </option>
              ),
            )}
          </select>
        </div>

        {n < 1 && (
          <div className="notice err">
            Check-out must be after check-in.
          </div>
        )}
        {avail && !avail.available && n >= 1 && (
          <div className="notice err">
            Fully booked for these dates — try other nights.
          </div>
        )}
        {avail && avail.available && (
          <div className="notice ok">
            {avail.remaining} room{avail.remaining > 1 ? 's' : ''} available for
            these dates.
          </div>
        )}

        <button className="btn" type="submit" disabled={!canSubmit}>
          {submitting ? 'Reserving…' : 'Confirm reservation →'}
        </button>
      </div>

      <aside className="summary">
        <h3>{hotel.name}</h3>
        <div className="s-jp jp">
          {hotel.nameJp} · {room.typeJp}
        </div>

        <div style={{ marginTop: 24 }}>
          <div className="sline">
            <span className="sl">Room</span>
            <span>{room.type}</span>
          </div>
          <div className="sline">
            <span className="sl">Where</span>
            <span>
              {hotel.city}, {hotel.region}
            </span>
          </div>
          <div className="sline">
            <span className="sl">Dates</span>
            <span>
              {checkIn} → {checkOut}
            </span>
          </div>
          <div className="sline">
            <span className="sl">
              {yen(room.pricePerNight)} × {n} night{n === 1 ? '' : 's'}
            </span>
            <span>{yen(total)}</span>
          </div>
        </div>

        <div className="stotal">
          <span className="label">Total</span>
          <span className="t">{yen(total)}</span>
        </div>
      </aside>
    </form>
  );
}
