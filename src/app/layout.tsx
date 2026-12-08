import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-cormorant' });

export const metadata: Metadata = {
  title: 'De Coastal Place | Events, Stays & Dining in Warri',
  description: 'Host your perfect event in Warri. De Coastal Place brings a grand hall, stylish lounge, restaurant and premium rooms together in Okuokoko.',
};
export const viewport: Viewport = { themeColor: '#0B0B0C' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${cormorant.variable}`}>{children}</body></html>;
}
