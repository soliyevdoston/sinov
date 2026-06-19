'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { API } from '../../lib/api';

export default function ManagePage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const c = code.trim().toUpperCase();
    if (!c) return;
    setLoading(true);
    const res = await fetch(`${API}/bookings/${c}`);
    setLoading(false);
    if (!res.ok) {
      setError('No reservation found with that code.');
      return;
    }
    router.push(`/booking/${c}`);
  }

  return (
    <main className="wrap">
      <div className="section-head">
        <h2>Find your booking</h2>
        <span className="idx jp">確認</span>
      </div>

      <form
        onSubmit={lookup}
        style={{ maxWidth: 480, padding: '24px 0 120px' }}
      >
        {error && <div className="notice err">{error}</div>}
        <div className="field">
          <label>Reservation code</label>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="YAD-1001"
            autoFocus
          />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Looking…' : 'Look up →'}
        </button>
      </form>
    </main>
  );
}
