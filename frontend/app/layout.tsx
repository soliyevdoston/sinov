import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Shippori_Mincho,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { TopBar } from '../components/TopBar';
import { Footer } from '../components/Footer';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jp = Shippori_Mincho({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jp',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'YADO — 宿 · Yapon mehmonxonalari',
  description:
    'Yaponiyaning ryokan, onsen va mehmonxonalari to‘plami. Onlayn xona band qiling.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${serif.variable} ${jp.variable} ${mono.variable}`}
      >
        <TopBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
