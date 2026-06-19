import Link from 'next/link';
import { notFound } from 'next/navigation';
import { API, Booking, yen } from '../../../lib/api';

export const dynamic = 'force-dynamic';

async function getBooking(code: string): Promise<Booking | null> {
  const res = await fetch(`${API}/bookings/${code}`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export default async function BookingPage({
  params,
}: {
  params: { code: string };
}) {
  const booking = await getBooking(params.code);
  if (!booking) notFound();

  return (
    <main className="wrap">
      <section className="confirm">
        <div className="seal jp">予</div>
        <h1>Reserved.</h1>
        <div className="code">{booking.code}</div>
        <p
          style={{
            color: 'var(--ink-soft)',
            marginTop: 16,
            maxWidth: '44ch',
            marginInline: 'auto',
          }}
        >
          A confirmation has been sent to {booking.email}. Present this code on
          arrival — keep it somewhere quiet.
        </p>

        <div className="confirm-card">
          <div className="sline">
            <span className="sl">Stay</span>
            <span>{booking.hotelName}</span>
          </div>
          <div className="sline">
            <span className="sl">Room</span>
            <span>{booking.roomType}</span>
          </div>
          <div className="sline">
            <span className="sl">Guest</span>
            <span>{booking.guestName}</span>
          </div>
          <div className="sline">
            <span className="sl">Guests</span>
            <span>{booking.guests}</span>
          </div>
          <div className="sline">
            <span className="sl">Dates</span>
            <span>
              {booking.checkIn} → {booking.checkOut} · {booking.nights}n
            </span>
          </div>
          <div className="stotal">
            <span className="label">Total</span>
            <span className="t">{yen(booking.total)}</span>
          </div>
        </div>

        <div style={{ marginTop: 32 }}>
          <Link href="/" className="btn ghost">
            ← Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
