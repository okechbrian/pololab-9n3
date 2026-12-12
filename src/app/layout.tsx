import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SpannerLab — 3D Automotive Academy & RHD Garage Lab',
  description:
    'Master the machine before touching a spanner. Interactive 3D mechanical cutaways, hands-on oil & service mistake simulators, 31 dashboard warning light triage guides, and OBD-II/VCDS diagnostics built for East Africa’s Right-Hand Drive fleet.',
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
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
