import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHotel } from '../../../../lib/api';
import { BookingForm } from '../../../../components/BookingForm';

export default function BookPage({
  params,
}: {
  params: { hotelId: string; roomId: string };
}) {
  const hotel = getHotel(params.hotelId);
  if (!hotel) notFound();
  const room = hotel.rooms.find((r) => r.id === params.roomId);
  if (!room) notFound();

  return (
    <main className="wrap">
      <Link href={`/hotels/${hotel.id}`} className="back">
        ← {hotel.name}
      </Link>

      <div className="section-head">
        <h2>Xona band qilish</h2>
        <span className="idx">Buyurtma</span>
      </div>

      <BookingForm hotel={hotel} room={room} />
    </main>
  );
}
