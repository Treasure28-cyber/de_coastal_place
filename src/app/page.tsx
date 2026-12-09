import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BedDouble, Utensils, Warehouse } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { PhotoCard } from '@/components/photo';
import { QuickEnquiry } from '@/components/quick-enquiry';
import { SectionTitle } from '@/components/section-title';
import { imageConfig, venue } from '@/data/venue';

export const metadata: Metadata = {
  title: 'De Coastal Place | Events, Dining & Rooms in Warri',
  description: 'Host an event, ask about a room, or visit the restaurant and bar at De Coastal Place, 3 Trust Dick Street, Okuokoko, Warri.',
  alternates: { canonical: '/' },
  openGraph: { title: 'De Coastal Place | Events, Dining & Rooms in Warri', description: 'One address for events, dining and stays in Okuokoko, Warri.', url: '/', images: ['/images/og-image.png'] },
  twitter: { card: 'summary_large_image', images: ['/images/og-image.png'] },
};

const choices: { title: string; href: string; detail: string; Icon: typeof Warehouse; photo?: { src: string; alt: string; caption: string } }[] = [
  { title: 'Host an Event', href: '/events', detail: 'A hall and lounge for your occasion.', Icon: Warehouse },
  { title: 'Stay With Us', href: '/rooms', detail: 'Ask about rooms for guests travelling in.', Icon: BedDouble },
  { title: 'Eat & Drink', href: '/restaurant', detail: 'Visit the restaurant, bar and lounge.', Icon: Utensils },
];

export default function HomePage() {
  const homeGallery = [imageConfig.lounge[0], imageConfig.lounge[1], imageConfig.reception, imageConfig.exterior];
  return <SiteShell>
    <section className="hero home-hero" id="top"><div className="hero-image"><Image src={imageConfig.hero.src} alt={imageConfig.hero.alt} fill priority sizes="100vw" className="photo" /></div><div className="hero-scrim" /><div className="container hero-content"><p className="eyebrow">Okuokoko, Warri</p><h1>Your Event. Your Guests.<br />One Address in Warri.</h1><p className="hero-copy">A grand hall, a stylish lounge, a restaurant and bar, and rooms for guests who have travelled. Plan the whole day at {venue.address}.</p><div className="hero-actions"><Link href="/book?service=event" className="button button-primary">Check Your Date <ArrowRight size={18} /></Link><Link href="#services" className="button button-secondary">See Our Services</Link></div></div><span className="hero-location">{venue.address}</span></section>
    <section className="section section-ivory" id="services"><div className="container"><SectionTitle eyebrow="Choose what you need">What are you looking for?</SectionTitle><p className="lead-copy">Start with an event, a place to stay, or somewhere to eat and drink.</p><div className="service-chooser">{choices.map(({ title, href, detail, Icon, photo }) => <Link href={href} className={`service-card ${photo ? 'has-photo' : 'service-card-plain'}`} key={href}>{photo && <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 90vw, 33vw" className="photo" />}<div className="service-card-content"><Icon size={25} /><h3>{title}</h3><p>{detail}</p><span>Explore <ArrowUpRight size={18} /></span></div></Link>)}</div></div></section>
    <section className="section section-dark"><div className="container split-intro"><div><p className="eyebrow">One address in Okuokoko</p><h2>Everything your event needs, in one place.</h2></div><div><p className="lead-copy">Host in the hall, relax in the lounge, eat at the restaurant and bar, and let out-of-town guests rest in rooms on site. No convoys between venues.</p><p>{venue.address}</p><Link href="/contact" className="text-link">Get directions <ArrowRight size={17} /></Link></div></div></section>
    <section className="section section-ivory"><div className="container hall-feature"><div className="hall-feature-image"><Image src={imageConfig.hall[0].src} alt={imageConfig.hall[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" className="photo" /></div><div><p className="eyebrow">For weddings, parties and more</p><h2>The Grand Hall.</h2><p>White fluted columns, crystal chandeliers and gold Chiavari chairs. Arrange the room round-table or make a layout that suits your occasion.</p><Link href="/events#the-hall" className="button button-dark">Explore the Event Centre <ArrowRight size={18} /></Link></div></div></section>
    <section className="section section-dark"><div className="container"><div className="section-row"><SectionTitle eyebrow="Take a look around">A few of the spaces.</SectionTitle><Link href="/gallery" className="text-link">See the gallery <ArrowRight size={17} /></Link></div><div className="home-gallery">{homeGallery.map((photo) => <PhotoCard key={photo.src} photo={photo} sizes="(max-width: 700px) 48vw, 25vw" />)}</div></div></section>
    {venue.googleReviews.length > 0 && <section className="section section-ivory"><div className="container"><SectionTitle eyebrow="Guest reviews">What our guests say.</SectionTitle><div className="review-grid">{venue.googleReviews.map((review) => <blockquote key={review.author}><p>“{review.text}”</p><cite>{review.author}</cite></blockquote>)}</div></div></section>}
    <section className="closing-banner home-closing"><div className="closing-scrim" /><div className="container closing-content"><p className="eyebrow">Start with your date</p><h2>Got a date in mind?</h2><p>Choose your occasion and preferred date. We will check availability with you.</p><QuickEnquiry /></div></section>
  </SiteShell>;
}
