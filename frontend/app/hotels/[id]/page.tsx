import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHotel, yen, kindLabel } from '../../../lib/api';
import { Reveal } from '../../../components/Reveal';
import { Img } from '../../../components/Img';

export default function HotelPage({ params }: { params: { id: string } }) {
  const hotel = getHotel(params.id);
  if (!hotel) notFound();

  return (
    <main className="wrap">
      <Link href="/#stays" className="back">
        ← To‘plamga qaytish
      </Link>

      <section className="detail-hero">
        <div className="detail-block">
          <Img className="photo" src={hotel.image} alt={hotel.name} />
          <div className="blk-meta">
            <div className="mono" style={{ color: 'rgba(255,255,255,0.78)' }}>
              {kindLabel(hotel.kind)} · {hotel.established}-yildan
            </div>
            <div className="jp" style={{ fontSize: '1.9rem', marginTop: 6 }}>
              {hotel.nameJp}
            </div>
          </div>
        </div>

        <div className="detail-info">
          <div className="label" style={{ marginBottom: 14 }}>
            {hotel.region} · {hotel.city}
          </div>
          <h1>{hotel.name}</h1>
          <div className="h-jp">{hotel.tagline}</div>
          <p className="desc">{hotel.description}</p>

          <div className="kv">
            <div>
              <div className="k">Reyting</div>
              <div className="v">★ {hotel.rating}</div>
            </div>
            <div>
              <div className="k">Kechasiga</div>
              <div className="v">{yen(hotel.fromPrice)}</div>
            </div>
            <div>
              <div className="k">Xona turlari</div>
              <div className="v">{hotel.rooms.length}</div>
            </div>
          </div>

          <div className="amenities">
            {hotel.amenities.map((a) => (
              <span key={a} className="amenity">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="section-head">
        <h2>Xonalar</h2>
        <span className="idx">{hotel.rooms.length} ta</span>
      </div>

      <div className="rooms">
        {hotel.rooms.map((r, i) => (
          <Reveal as="div" key={r.id} className="room" delay={i * 80}>
            <div>
              <span className="rname">{r.type}</span>
              <span className="rjp jp">{r.typeJp}</span>
            </div>
            <div className="rcap">{r.capacity} kishigacha</div>
            <div className="rprice">
              <span>kechasiga</span>
              {yen(r.pricePerNight)}
            </div>
            <div style={{ textAlign: 'right' }}>
              <Link href={`/book/${hotel.id}/${r.id}`} className="btn">
                Band qilish →
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
