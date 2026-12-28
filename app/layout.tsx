import type { Metadata } from 'next';
import { Cormorant_Garamond, Italiana } from 'next/font/google';
import FloralSprite from '@/components/FloralSprite';
import RealisticFlowers from '@/components/RealisticFlowers';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const italiana = Italiana({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-italiana',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jaraaf & Baba — 9 janvier 2027',
  description: "Jaraaf & Baba — Notre mariage le 9 janvier 2027 à la Mosquée de la Zac, Thiès, Sénégal.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${italiana.variable}`}>
      <body>
        <FloralSprite />
        <RealisticFlowers />
        {children}
      </body>
    </html>
  );
}
