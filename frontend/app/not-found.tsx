import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap">
      <section className="confirm">
        <div className="seal jp" style={{ background: 'var(--ink)' }}>
          無
        </div>
        <h1>Sahifa topilmadi</h1>
        <p style={{ color: 'var(--ink-soft)', marginTop: 12 }}>
          Siz qidirayotgan sahifa yoki maskan mavjud emas.
        </p>
        <div style={{ marginTop: 28 }}>
          <Link href="/" className="btn">
            ← Bosh sahifa
          </Link>
        </div>
      </section>
    </main>
  );
}
