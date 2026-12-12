import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
