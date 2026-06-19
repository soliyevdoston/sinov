import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap">
      <section className="confirm">
        <div className="seal jp" style={{ background: 'var(--ink)' }}>
          無
        </div>
        <h1>Nothing here.</h1>
        <p style={{ color: 'var(--ink-soft)', marginTop: 12 }}>
          The page or stay you’re looking for doesn’t exist.
        </p>
        <div style={{ marginTop: 28 }}>
          <Link href="/" className="btn">
            ← Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
