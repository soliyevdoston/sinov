'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Hotel, yen, kindLabel } from '../lib/api';
import { Reveal } from './Reveal';
import { Img } from './Img';

const KINDS: { value: string; label: string }[] = [
  { value: 'All', label: 'Hammasi' },
  { value: 'Ryokan', label: 'Ryokan' },
  { value: 'Onsen', label: 'Onsen' },
  { value: 'Hotel', label: 'Mehmonxona' },
];

export function HotelExplorer({
  hotels,
  regions,
}: {
  hotels: Hotel[];
  regions: string[];
}) {
  const [region, setRegion] = useState('All');
  const [kind, setKind] = useState('All');

  const filtered = useMemo(
    () =>
      hotels.filter(
        (h) =>
          (region === 'All' || h.region === region) &&
          (kind === 'All' || h.kind === kind),
      ),
    [hotels, region, kind],
  );

  return (
    <div id="stays">
      <div className="section-head">
        <h2>Maskanlar to‘plami</h2>
        <span className="idx">
          {String(filtered.length).padStart(2, '0')} /{' '}
          {String(hotels.length).padStart(2, '0')}
        </span>
      </div>

      <div className="filters">
        {KINDS.map((k) => (
          <button
            key={k.value}
            className="chip"
            data-active={kind === k.value}
            onClick={() => setKind(k.value)}
          >
            {k.label}
          </button>
        ))}
      </div>
      <div className="filters" style={{ marginBottom: 18 }}>
        <button
          className="chip"
          data-active={region === 'All'}
          onClick={() => setRegion('All')}
        >
          Barcha hududlar
        </button>
        {regions.map((r) => (
          <button
            key={r}
            className="chip"
            data-active={region === r}
            onClick={() => setRegion(r)}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="hlist">
        {filtered.length === 0 && (
          <div style={{ padding: '40px 0', color: 'var(--ink-soft)' }}>
            Ushbu filtrlarga mos maskan topilmadi.
          </div>
        )}
        {filtered.map((h, i) => (
          <Reveal key={h.id} delay={Math.min(i, 6) * 70}>
            <Link href={`/hotels/${h.id}`} className="hrow">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span className="block" aria-hidden>
                <Img src={h.image} alt={`${h.name} xonasi`} loading="lazy" />
              </span>
              <span>
                <span className="hname">
                  {h.name}
                  <span className="hjp jp">{h.nameJp}</span>
                </span>
                <span className="htag" style={{ display: 'block' }}>
                  {h.tagline}
                </span>
              </span>
              <span className="hwhere">
                {kindLabel(h.kind)} · {h.city}
                <br />
                {h.region}
              </span>
              <span className="hprice">
                <span className="from">kechasiga</span>
                <span className="amt">{yen(h.fromPrice)}</span>
              </span>
              <span className="arrow">→</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
