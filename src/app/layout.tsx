import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PoloLab 9N3 — Interactive 3D Mechanical Explorer (1.6L BTS / 09G)',
  description:
    'Interactive browser-based 3D cutaway explorer for the 2006 Volkswagen Polo 9N3 1.6L BTS 16V chain-driven engine and 09G 6-speed automatic.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="bg-[#0B0F17] text-slate-100 antialiased selection:bg-sky-400/30 selection:text-sky-100 overflow-hidden">
        {children}
      </body>
    </html>
  );
}
