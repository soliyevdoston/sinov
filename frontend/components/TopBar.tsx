import Link from 'next/link';

export function TopBar() {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href="/" className="brand">
          <span className="mark jp">宿</span>
          <span className="name">Yado</span>
        </Link>
        <nav className="nav">
          <Link href="/#stays">Maskanlar</Link>
          <Link href="/#about">Biz haqimizda</Link>
          <Link href="/manage">Buyurtmalarim</Link>
        </nav>
      </div>
    </header>
  );
}
