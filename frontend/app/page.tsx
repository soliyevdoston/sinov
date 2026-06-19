import Link from 'next/link';
import { getHotels, getRegions, HERO_IMAGE } from '../lib/api';
import { HotelExplorer } from '../components/HotelExplorer';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';

export default function HomePage() {
  const hotels = getHotels();
  const regions = getRegions();

  return (
    <main>
      <section className="hero">
        <div className="hero-bg">
          <Img src={HERO_IMAGE} alt="Yapon mehmonxonasi xonasi" />
        </div>

        <div className="hero-inner wrap">
          <div className="eyebrow">Yaponiya mehmonxonalari · 2026</div>
          <h1>
            <span>Yaponiyaning</span>
            <span>eng sokin</span>
            <span>
              <em>go‘shalari.</em>
            </span>
          </h1>
          <p className="lede">
            Yaponiya bo‘ylab diqqat bilan tanlangan ryokan, onsen va shahar
            mehmonxonalari to‘plami — dabdaba uchun emas, osudalik uchun
            saralangan.
          </p>
          <div className="hero-cta">
            <Link href="#stays" className="btn">
              Mehmonxonalarni ko‘rish →
            </Link>
            <Link href="/manage" className="btn ghost light">
              Buyurtmalarim
            </Link>
          </div>
        </div>

        <Link href="#stays" className="scrollcue" aria-label="Pastga">
          <span>Pastga</span>
          <span className="dot" />
        </Link>
      </section>

      <div className="wrap">
        <div className="hero-meta">
          {[
            { n: hotels.length, l: 'Tanlangan maskan' },
            { n: regions.length, l: 'Hudud' },
            { n: 1718, l: 'Eng qadimiysi' },
            { n: '4.8', l: 'O‘rtacha reyting' },
          ].map((s, i) => (
            <Reveal as="div" className="stat" key={s.l} delay={i * 90}>
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </Reveal>
          ))}
        </div>

        <hr className="rule" />

        <HotelExplorer hotels={hotels} regions={regions} />
      </div>
    </main>
  );
}
