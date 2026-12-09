import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock3, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { SectionTitle } from '@/components/section-title';
import { ContactForm } from '@/components/contact-form';
import { venue } from '@/data/venue';

export const metadata: Metadata = { title: 'Contact De Coastal Place | Okuokoko, Warri', description: 'Find and contact De Coastal Place at 3 Trust Dick Street, Okuokoko, Warri. Call, message on WhatsApp or get directions.', alternates: { canonical: '/contact' }, openGraph: { title: 'Contact | De Coastal Place', description: 'Find and contact De Coastal Place in Okuokoko, Warri.', url: '/contact', images: ['/images/og-image.png'] }, twitter: { card: 'summary_large_image', images: ['/images/og-image.png'] } };

const faqs = [
  { q: 'How do I check if my event date is free?', a: 'Send us your preferred date and estimated guest count. The team can check availability and discuss the next steps with you.' },
  { q: 'Can guests stay on site?', a: 'Rooms are at the venue. Contact the team to ask about room options and availability for your dates.' },
  { q: 'How do I secure a date or room?', a: 'Start by sending an enquiry so the team can check availability. The venue will discuss arrangements directly with you; an online request does not confirm a booking.' },
];

export default function ContactPage() { return <SiteShell>
  <section className="page-hero page-hero-plain"><div className="container"><p className="eyebrow">De Coastal Place · Okuokoko</p><h1>Let’s talk<br />about your plans.</h1><p>Ask about a date, a room, the restaurant or finding us in Warri.</p><Link href="/book" className="button button-primary">Make an enquiry <ArrowRight size={18} /></Link></div></section>
  <section className="section section-ivory"><div className="container contact-layout"><div><SectionTitle eyebrow="Visit the venue">3 Trust Dick Street.</SectionTitle><div className="contact-card"><p><MapPin /> <span>{venue.address}</span></p><a href={`https://maps.google.com/?q=${encodeURIComponent(venue.address)}`} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={17} /></a>{venue.phones.map((phone) => <a href={`tel:${phone}`} key={phone}><Phone size={18} /> {phone}</a>)}<a href={`https://wa.me/${venue.phones[0].replace('+', '')}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp our team</a>{venue.openHours && <p><Clock3 /> <span>{venue.openHours}</span></p>}<a href={`https://instagram.com/${venue.instagram}`} target="_blank" rel="noreferrer"><Instagram size={18} /> @{venue.instagram}</a></div><div className="map-card"><MapPin size={30} /><b>Okuokoko, Warri</b><span>Use Google Maps for directions to the venue.</span><a href={`https://maps.google.com/?q=${encodeURIComponent(venue.address)}`} target="_blank" rel="noreferrer" className="text-link dark-link">Open directions <ArrowRight size={16} /></a></div></div><div><SectionTitle eyebrow="Send a message">What can we help with?</SectionTitle><ContactForm /></div></div></section>
  <section className="section section-dark"><div className="container"><SectionTitle eyebrow="Choose a service">Start in the right place.</SectionTitle><div className="contact-service-links"><Link href="/events"><b>Event Centre</b><span>Ask about the hall, lounge or an event date.</span><ArrowRight /></Link><Link href="/restaurant"><b>Restaurant & Bar</b><span>Ask for the current menu or opening hours.</span><ArrowRight /></Link><Link href="/rooms"><b>Hotel Rooms</b><span>Ask about room options and availability.</span><ArrowRight /></Link></div></div></section>
  <section className="section section-ivory" id="faqs"><div className="container"><SectionTitle eyebrow="Good to know">Common questions.</SectionTitle><div className="contact-faq">{faqs.map(({q,a})=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
  <section className="section section-dark"><div className="container section-cta"><p className="eyebrow">Plan with the venue team</p><h2>Ready to ask about a date?</h2><p>Send a request with the details you have so far.</p><Link href="/book?service=event" className="button button-primary">Check your date <ArrowRight size={18} /></Link></div></section>
</SiteShell>; }
