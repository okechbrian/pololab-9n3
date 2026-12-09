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
  title: 'PoloLab — Uganda 3D Automotive Academy (VW Polo 9N3 RHD & Fleet Lab)',
  description:
    'Interactive browser-based 3D cutaway automotive learning platform built for Uganda’s Right-Hand Drive fleet — starting with the 2006 VW Polo 9N3 (1.6L BTS / 09G) and expanding to Toyota Fielder, Aqua Hybrid, Prado, Subaru, and Mazda.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowSemiCondensed.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
