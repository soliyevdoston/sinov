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
          <Link href="/#stays">Stays</Link>
          <Link href="/#about">Philosophy</Link>
          <Link href="/manage">My booking</Link>
        </nav>
      </div>
    </header>
  );
}
