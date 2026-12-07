import type { Metadata } from 'next';
import { Barlow, Barlow_Semi_Condensed, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PoloLab — Interactive 3D Automotive Explorer (2006 VW Polo 9N3 RHD)',
  description:
    'Interactive browser-based 3D cutaway engineering studio inspired by Spark to Wheels — starting with the 2006 Volkswagen Polo 9N3 (RHD, 1.6L BTS 16V / 09G 6-Speed Auto).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowSemiCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased overflow-hidden">{children}</body>
    </html>
  );
}
