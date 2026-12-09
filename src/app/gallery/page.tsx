import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { SectionTitle } from '@/components/section-title';
import { GalleryBrowser, type GalleryPhoto } from '@/components/gallery-browser';
import { imageConfig } from '@/data/venue';

export const metadata: Metadata = { title: 'Gallery | De Coastal Place, Warri', description: 'Explore photographs of the Grand Hall, lounge and spaces at De Coastal Place in Okuokoko, Warri.', alternates: { canonical: '/gallery' }, openGraph: { title: 'Gallery | De Coastal Place', description: 'Photos of the hall and lounge at De Coastal Place.', url: '/gallery', images: ['/images/og-image.png'] }, twitter: { card: 'summary_large_image', images: ['/images/og-image.png'] } };

const photos: GalleryPhoto[] = [
  { ...imageConfig.hall[0], category: 'Hall' },
  { ...imageConfig.lounge[0], category: 'Lounge' },
  { ...imageConfig.lounge[1], category: 'Lounge' },
  { ...imageConfig.reception, category: 'Events' },
  { ...imageConfig.exterior, category: 'Events' },
];

export default function GalleryPage() { return <SiteShell>
  <section className="page-hero page-hero-plain"><div className="container"><p className="eyebrow">De Coastal Place, Okuokoko</p><h1>See the spaces<br />for yourself.</h1><p>Browse photographs of the Grand Hall, lounge and venue. More room and restaurant photos can be added as they become available.</p><Link href="/book?service=event" className="button button-primary">Ask about a visit <ArrowRight size={18} /></Link></div></section>
  <section className="section section-ivory"><div className="container"><SectionTitle eyebrow="The venue">A look around De Coastal Place.</SectionTitle><GalleryBrowser photos={photos} /></div></section>
  <section className="section section-dark"><div className="container split-intro"><div><p className="eyebrow">The Grand Hall</p><h2>White columns and chandeliers.</h2></div><div><p className="lead-copy">See the hall set for a gathering. Ask the team about available layouts and how the space can suit your occasion.</p><Link href="/events#the-hall" className="text-link">Explore the Event Centre <ArrowRight size={17} /></Link></div></div></section>
  <section className="section section-ivory"><div className="container split-intro"><div><p className="eyebrow">The Lounge</p><h2>Another place to gather.</h2></div><div><p className="lead-copy">The lounge has blue velvet booths, warm lighting and a bar. Ask whether it fits your event plans or evening out.</p><Link href="/restaurant" className="text-link dark-link">Visit the Restaurant & Bar <ArrowRight size={17} /></Link></div></div></section>
  <section className="section section-dark"><div className="container gallery-close"><SectionTitle eyebrow="Plan your visit">Want to see a space in person?</SectionTitle><p className="lead-copy">Contact De Coastal Place in Okuokoko to ask about a visit or send an enquiry.</p><Link href="/contact" className="button button-primary">Contact us <ArrowRight size={18} /></Link></div></section>
</SiteShell>; }
