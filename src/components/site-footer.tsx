import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3, Instagram, Phone } from 'lucide-react';
import { venue } from '@/data/venue';

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div className="footer-brand"><Link href="/" className="brand" aria-label="De Coastal Place home"><Image src="/images/logo.png" width={180} height={92} alt="De Coastal Place" sizes="152px" /></Link><p>{venue.tagline}</p><Link href="/book?service=event" className="button button-primary">Plan your event</Link></div>
    <div className="footer-column"><h2>Visit</h2><p>{venue.address}</p>{venue.openHours && <p><Clock3 size={16} /> {venue.openHours}</p>}</div>
    <div className="footer-column"><h2>Talk to us</h2>{venue.phones.map((phone) => <a href={`tel:${phone}`} key={phone}><Phone size={16} /> {phone}</a>)}<a href={`https://instagram.com/${venue.instagram}`} target="_blank" rel="noreferrer"><Instagram size={16} /> @{venue.instagram}</a></div>
    <div className="footer-column"><h2>Explore</h2>{[['Home','/'],['Event Centre','/events'],['Restaurant & Bar','/restaurant'],['Hotel Rooms','/rooms'],['Gallery','/gallery'],['Contact','/contact'],['FAQs','/contact#faqs']].map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} De Coastal Place.</span><a href="https://lintel.biz" target="_blank" rel="noreferrer">Website by Lintel <ArrowUpRight size={14} /></a><a href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>;
}
