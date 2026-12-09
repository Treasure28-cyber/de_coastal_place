import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { venue } from '@/data/venue';
import { siteUrl } from '@/data/site-url';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-cormorant' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'De Coastal Place | Events, Stays & Dining in Warri',
  description: 'Host your perfect event in Warri. De Coastal Place brings a grand hall, stylish lounge, restaurant and premium rooms together in Okuokoko.',
  openGraph: { type: 'website', siteName: 'De Coastal Place', title: 'De Coastal Place | Events, Stays & Dining in Warri', description: 'Host your event at 3 Trust Dick Street, Okuokoko, Warri.', images: [{ url: '/images/og-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'De Coastal Place | Events, Stays & Dining in Warri', images: ['/images/og-image.png'] },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
};
export const viewport: Viewport = { themeColor: '#0B0B0C' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'EventVenue', name: venue.name,
    description: 'An event venue with a hall, lounge, restaurant, bar and rooms in Okuokoko, Warri.',
    address: { '@type': 'PostalAddress', streetAddress: '3 Trust Dick Street, Okuokoko', addressLocality: 'Warri', addressRegion: 'Delta State', addressCountry: 'NG' },
    telephone: venue.phones,
    sameAs: [`https://instagram.com/${venue.instagram}`],
    ...(venue.openHours ? { openingHours: venue.openHours } : {}),
  };
  return <html lang="en"><body className={`${inter.variable} ${cormorant.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />{children}</body></html>;
}
