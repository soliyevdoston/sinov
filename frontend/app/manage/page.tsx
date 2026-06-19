'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ManagePage() {
  const [code, setCode] = useState('');
  const [found, setFound] = useState('');

  function lookup(e: React.FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (c) setFound(c);
  }

  return (
    <main className="wrap">
      <div className="section-head">
        <h2>Buyurtmalarim</h2>
        <span className="idx">Tekshirish</span>
      </div>

      {!found ? (
        <form onSubmit={lookup} style={{ maxWidth: 480, padding: '24px 0 120px' }}>
          <div className="field">
            <label>Buyurtma kodi</label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="YAD-1234"
              autoFocus
            />
          </div>
          <button className="btn btn-lg" type="submit">
            Tekshirish →
          </button>
          <p
            style={{
              marginTop: 14,
              fontSize: '0.85rem',
              color: 'var(--ink-faint)',
            }}
          >
            Buyurtma kodingizni kiriting. (Demo rejim — istalgan kodni sinab
            ko‘ring.)
          </p>
        </form>
      ) : (
        <section className="confirm" style={{ paddingTop: 40 }}>
          <div className="seal pop">✓</div>
          <h1>Buyurtma topildi</h1>
          <div className="code">{found}</div>
          <div className="confirm-card">
            <div className="sline">
              <span className="sl">Holati</span>
              <span style={{ color: 'var(--shu)' }}>Tasdiqlangan</span>
            </div>
            <div className="sline">
              <span className="sl">Maskan</span>
              <span>Hoshi no Yado</span>
            </div>
            <div className="sline">
              <span className="sl">Xona</span>
              <span>Bog‘ tatami xonasi</span>
            </div>
            <div className="sline">
              <span className="sl">Sana</span>
              <span>2 kecha</span>
            </div>
            <div className="stotal">
              <span className="label">Jami</span>
              <span className="t">¥76,000</span>
            </div>
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/" className="btn">
              ← Bosh sahifa
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
