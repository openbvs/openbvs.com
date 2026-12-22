import type { Metadata, Viewport } from 'next';
import './globals.css';

const baslik = 'openbvs — software for imaging, work and play';
const aciklama = 'Software for work, health and play: a DICOM viewer, spine tools, ICD-10, screen capture, notes, games and more.';

export const metadata: Metadata = {
  metadataBase: new URL('https://openbvs.com'),
  title: baslik,
  description: aciklama,
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/openbvs-sea.svg', type: 'image/svg+xml' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: baslik, description: aciklama, type: 'website', url: 'https://openbvs.com/', siteName: 'openbvs', locale: 'en_GB',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'openbvs: a turquoise seahorse mark' }],
  },
  twitter: { card: 'summary_large_image', title: baslik, description: aciklama, images: ['/og-image.png'] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A0F1D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
