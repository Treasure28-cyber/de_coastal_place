'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, CalendarDays, Check, ChevronDown, Clock3, Instagram, MapPin, Menu, MessageCircle, Music2, PartyPopper, Phone, Send, Utensils, X } from 'lucide-react';

const phone = '2348135841358';
const navLinks = [ ['Events', '#events'], ['The Hall', '#hall'], ['Lounge', '#lounge'], ['Rooms', '#rooms'], ['Menu', '#dine'], ['Gallery', '#gallery'], ['Contact', '#contact'] ];
const eventTypes = [
  { title: 'Weddings & Receptions', text: 'A graceful hall for your reception, with room for every guest.', icon: PartyPopper },
  { title: 'Birthdays & Parties', text: 'Milestones deserve a setting that matches the moment.', icon: Music2 },
  { title: 'Conferences & Seminars', text: 'A spacious, comfortable hall for seminars, launches and meetings.', icon: CalendarDays },
  { title: 'Corporate Events', text: 'A professional setting with rooms on-site for out-of-town guests.', icon: Utensils },
];
const faqs = [
  { question: 'How many guests can the hall seat?', answer: <>Seats up to <Confirm>CAPACITY</Confirm> guests. Please contact us to confirm the setup for your event.</> },
  { question: 'How do I check if my date is free?', answer: "Send us your date and guest count on WhatsApp or call, and we'll confirm availability." },
  { question: 'Can my guests lodge at the venue?', answer: 'Yes. Hotel rooms are on-site.' },
  { question: 'Do you offer catering and drinks for events?', answer: <><Confirm>CONFIRM</Confirm> — please contact our team for catering and drinks details.</> },
  { question: 'Is there backup power?', answer: <Confirm>CONFIRM</Confirm> },
  { question: 'Is there parking?', answer: <Confirm>CONFIRM</Confirm> },
  { question: 'How do I secure my date?', answer: <><Confirm>CONFIRM</Confirm> — contact us to discuss booking and payment details.</> },
] as const;
const dishes = ['Breakfast', 'Local Delicacies', 'Grills & Barbecue', 'Main Meals', 'Small Chops', 'Desserts', 'Cocktails', 'Mocktails', 'Wines', 'Premium Spirits', 'Beer'];

function Confirm({ children }: { children: React.ReactNode }) { return <span className="confirm">[{children} — CONFIRM]</span>; }
function SectionHeading({ word, title, light = false }: { word: string; title: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'on-dark' : ''}`}><span aria-hidden="true" className="giant-word">{word}</span><h2>{title}</h2></div>;
}
function Photo({ src, alt, className = '', priority = false, sizes }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  return <Image src={src} alt={alt} fill priority={priority} sizes={sizes ?? '(max-width: 768px) 100vw, 50vw'} className={`photo ${className}`} />;
}

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [lightbox]);

  function sendEnquiry(formData: FormData) {
    const fields = ['Name', 'Phone / WhatsApp', 'Event type', 'Event date', 'Estimated guests', 'Message'];
    const keys = ['name', 'phone', 'event', 'date', 'guests', 'message'];
    const body = fields.map((label, index) => `${label}: ${formData.get(keys[index]) || 'Not provided'}`).join('\n');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(`Hello De Coastal Place, I would like to make an enquiry.\n\n${body}`)}`, '_blank', 'noopener,noreferrer');
  }

  return <>
    <header className={`site-header ${scrolled || menuOpen ? 'is-solid' : ''}`}>
      <div className="nav-wrap">
        <a href="#top" className="brand" aria-label="De Coastal Place home"><Image src="/images/logo.png" width={152} height={60} alt="De Coastal Place logo" priority /></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}<a href="#contact" className="button button-primary nav-cta">Check Availability</a></nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navLinks.map(([label, href]) => <a href={href} key={label} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={17} /></a>)}<a href="#contact" className="button button-primary" onClick={() => setMenuOpen(false)}>Check Availability</a></nav>}
    </header>

    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image"><Photo src="/images/hall-1.webp" alt="The grand hall set for a celebration, with gold chairs and crystal chandeliers" priority sizes="100vw" /></div>
        <div className="hero-scrim" aria-hidden="true" /><div className="hero-radial" aria-hidden="true" /><div className="hero-bottom" aria-hidden="true" />
        <div className="hero-content"><p className="eyebrow">Okuokoko, Warri</p><h1 id="hero-title">Host Your Perfect<br className="desktop-break" /> Event in Warri</h1><p className="hero-copy">A grand hall, a stylish lounge and premium rooms for your guests, all at one address. Weddings, birthdays, corporate events and more.</p><div className="hero-actions"><a href="#contact" className="button button-primary">Check Date Availability <ArrowRight size={16} /></a><a href="#hall" className="button button-secondary">Explore the Hall</a></div></div>
        <div className="trust-strip"><span><Check size={14} /> Open 24/7</span><i /> <span><Check size={14} /> Hotel rooms on-site</span><i /> <span><Check size={14} /> Restaurant & bar</span><i /> <span>Seats up to <Confirm>CAPACITY</Confirm></span></div>
        <a href="#events" className="scroll-cue" aria-label="Scroll to explore"><ArrowDown size={18} /></a>
      </section>

      <section className="celebrate section-ivory" id="events"><div className="container">
        <SectionHeading word="Celebrate" title="One address for the whole occasion." />
        <div className="celebrate-grid"><div className="celebrate-copy"><p>De Coastal Place brings a grand event hall, a stylish lounge, a restaurant and bar, and hotel rooms together in Okuokoko, Warri. Your guests can eat, celebrate, unwind and stay without leaving the venue.</p><div className="stats"><div><strong>24/7</strong><span>Open</span></div><div><strong>4</strong><span>Spaces under one roof</span></div><div><strong><Confirm>CAPACITY</Confirm></strong><span>Guests in the hall <b>[CONFIRM]</b></span></div></div></div><figure className="celebrate-photo"><div className="image-frame portrait"><Photo src="/images/lounge-2.webp" alt="Red and blue velvet booths beneath arched, softly lit niches in the lounge" /></div><figcaption>Luxury. Leisure. Lifestyle.</figcaption></figure></div>
      </div></section>

      <section className="events-section section-dark" id="event-types"><div className="container"><p className="eyebrow">Make it memorable</p><h2 className="display-heading">A setting for every<br className="desktop-break" /> kind of gathering.</h2><div className="event-grid">{eventTypes.map(({ title, text, icon: Icon }, index) => <article className="event-card" key={title}><div className="card-top"><span className="line-icon"><Icon size={22} strokeWidth={1.5} /></span><span className="card-index">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><a href="#contact" className="text-link">Enquire <ArrowUpRight size={15} /></a></article>)}</div></div></section>

      <section className="hall-section section-ivory" id="hall"><div className="container"><SectionHeading word="Gather" title="The Grand Hall." /><p className="section-intro">White fluted columns, crystal chandeliers and gold Chiavari chairs set the stage for an elegant evening. Arrange the seating around your guest list.</p>
        <div className="hall-grid"><button className="image-button hall-main" onClick={() => setLightbox('/images/hall-2.webp')} aria-label="View grand hall photo"><Photo src="/images/hall-2.webp" alt="The grand hall with a large chandelier and elegant event seating" /></button><button className="image-button detail-image detail-one" onClick={() => setLightbox('/images/hall-1.webp')} aria-label="View crystal chandelier detail"><Photo src="/images/hall-1.webp" alt="Crystal chandeliers above the grand hall" /></button><div className="detail-caption">Crystal chandeliers</div><button className="image-button detail-image detail-two" onClick={() => setLightbox('/images/hall-2.webp')} aria-label="View gold Chiavari seating"><Photo src="/images/hall-2.webp" alt="Gold Chiavari seating arranged in the grand hall" /></button><div className="detail-caption">Gold Chiavari seating</div><button className="image-button detail-image detail-three" onClick={() => setLightbox('/images/hall-1.webp')} aria-label="View fluted columns"><Photo src="/images/hall-1.webp" alt="Fluted columns inside the grand hall" /></button><div className="detail-caption">Fluted columns</div></div>
        <div className="hall-bottom"><ul className="feature-list"><li>Flexible round-table layout</li><li>Feature wall ready for your backdrop or screen</li><li>Seats up to <Confirm>CAPACITY</Confirm> guests</li></ul><a href="#contact" className="button button-dark">Request a Quote <ArrowRight size={16} /></a></div>
      </div></section>

      <section className="roof-section" id="lounge"><div className="container"><div className="roof-heading"><p className="eyebrow">Stay a little longer</p><h2>Everything, under<br className="desktop-break" /> one roof.</h2></div><div className="roof-grid"><article className="roof-card roof-photo-card"><div className="roof-image"><Photo src="/images/lounge-1.webp" alt="Blue velvet booths and warm lighting in the lounge" /></div><div className="roof-card-body"><p className="location-tag"><MapPin size={13} /> Okuokoko, Warri</p><h3>The Lounge</h3><p>Blue velvet booths, warm lighting and a full bar for your after-party.</p><a href="#gallery" className="text-link">See the lounge <ArrowUpRight size={15} /></a></div></article><article className="roof-card roof-icon-card"><div className="roof-icon"><Utensils size={27} strokeWidth={1.3} /></div><p className="location-tag"><MapPin size={13} /> Okuokoko, Warri</p><h3>Restaurant & Bar</h3><p>Local delicacies, grills, cocktails and more, served all day.</p><a href="#dine" className="text-link">See the menu <ArrowUpRight size={15} /></a></article><article className="roof-card roof-icon-card"><div className="roof-icon"><BedDouble size={27} strokeWidth={1.3} /></div><p className="location-tag"><MapPin size={13} /> Okuokoko, Warri</p><h3>Hotel Rooms</h3><p>Comfortable rooms for out-of-town guests. From <Confirm>N45,000</Confirm> per night.</p><a href="#rooms" className="text-link">Ask about rooms <ArrowUpRight size={15} /></a></article></div></div></section>

      <section className="stay-section section-ivory" id="rooms"><div className="container"><SectionHeading word="Stay" title="Rooms for your guests." /><div className="stay-grid"><div><p className="section-intro stay-intro">Out-of-town family and friends can lodge on-site, steps from the celebration.</p><ul className="stay-list"><li><span>Guest rooms</span><Check size={17} /></li><li><span>Restaurant and bar on-site</span><Check size={17} /></li><li><span>Open 24/7</span><Check size={17} /></li><li><span>Group and event-guest bookings</span><a href="#contact">Ask us <ArrowRight size={14} /></a></li></ul><a href="#contact" className="text-link dark-link">Ask about rooms <ArrowRight size={15} /></a></div><div className="image-frame stay-photo"><Photo src="/images/reception.webp" alt="The De Coastal Place reception area" /></div></div></div></section>

      <section className="dine-section section-dark" id="dine"><div className="container dine-inner"><div className="dine-copy"><p className="eyebrow">Made for good company</p><h2>Great Food.<br />Good Drinks.<br /><em>Best Vibes.</em></h2><p>Settle in for something delicious. There’s always a reason to stay for one more.</p><a href="#contact" className="button button-primary">View Full Menu <ArrowRight size={16} /></a></div><div className="menu-board"><p className="menu-label">On the menu</p><div className="dish-list">{dishes.map((dish, i) => <div className="dish-row" key={dish}><span className="dish-number">{String(i + 1).padStart(2, '0')}</span><span>{dish}</span><ArrowUpRight size={14} /></div>)}</div><p className="menu-note">Ask our team for today’s selections.</p></div></div></section>

      <section className="gallery-section section-ivory" id="gallery"><div className="container"><div className="gallery-header"><div><p className="eyebrow dark-eyebrow">A glimpse of the occasion</p><h2 className="display-heading">Spaces made to<br /> bring people together.</h2></div><span className="gallery-count">The venue <span>—</span> 01 / 06</span></div><div className="gallery-grid"><button className="image-button gallery-item gallery-tall" onClick={() => setLightbox('/images/hall-1.webp')} aria-label="View hall gallery image"><Photo src="/images/hall-1.webp" alt="Wide view of the event hall ready for a celebration" /></button><button className="image-button gallery-item gallery-wide" onClick={() => setLightbox('/images/lounge-2.webp')} aria-label="View lounge gallery image"><Photo src="/images/lounge-2.webp" alt="Colorful booths and arched seating niches in the lounge" /></button><button className="image-button gallery-item" onClick={() => setLightbox('/images/hall-2.webp')} aria-label="View chandelier gallery image"><Photo src="/images/hall-2.webp" alt="Chandelier lighting in the event hall" /></button><button className="image-button gallery-item" onClick={() => setLightbox('/images/lounge-1.webp')} aria-label="View lounge gallery image"><Photo src="/images/lounge-1.webp" alt="Blue velvet lounge seating" /></button><button className="image-button gallery-item gallery-last" onClick={() => setLightbox('/images/reception.webp')} aria-label="View reception gallery image"><Photo src="/images/reception.webp" alt="Reception area at De Coastal Place" /></button><button className="image-button gallery-item" onClick={() => setLightbox('/images/lounge-3.jpg')} aria-label="View lounge gallery image"><Photo src="/images/lounge-3.jpg" alt="Additional lounge seating" /></button></div><div className="gallery-foot"><span><span className="gold-dot" /> Real moments, in their setting</span><a href="#contact" className="text-link dark-link">Plan your visit <ArrowRight size={15} /></a></div></div></section>

      <section className="reviews-section section-dark" id="reviews"><div className="container reviews-inner"><div><p className="eyebrow">Reviews</p><h2>Good times are<br /><em>meant to be shared.</em></h2></div><div className="reviews-placeholder"><div className="google-mark">G</div><div><p>Real guest reviews</p><span>Google reviews will appear here</span></div><span className="placeholder-label">PLACEHOLDER</span></div></div></section>

      <section className="faq-section section-ivory" id="faq"><div className="container faq-grid"><div className="faq-title"><p className="eyebrow dark-eyebrow">Good to know</p><h2>Questions,<br /><em>answered.</em></h2><p>Need a little more detail? We’re happy to help you plan.</p><a href="#contact" className="text-link dark-link">Talk to our team <ArrowRight size={15} /></a></div><div className="accordion">{faqs.map(({ question, answer }, index) => <article className={`faq-item ${openFaq === index ? 'faq-open' : ''}`} key={question}><button className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span className="faq-index">0{index + 1}</span><span>{question}</span><ChevronDown size={18} /></button>{openFaq === index && <div className="faq-answer">{answer}</div>}</article>)}</div></div></section>

      <section className="closing-banner"><div className="closing-image"><Photo src="/images/hall-1.webp" alt="The event hall ready to welcome the next celebration" sizes="100vw" /></div><div className="closing-scrim" /><div className="container closing-content"><p className="eyebrow">A beautiful day starts here</p><h2>Your date could be<br /><em>the next celebration.</em></h2><p>Tell us your date and guest count. We’ll confirm availability and take it from there.</p><div className="closing-actions"><a href="#contact" className="button button-primary">Check Date Availability <ArrowRight size={16} /></a><a href={`tel:+${phone}`} className="button button-secondary"><Phone size={15} /> Call Us</a></div></div></section>

      <section className="contact-section section-ivory" id="contact"><div className="container"><div className="contact-heading"><div><p className="eyebrow dark-eyebrow">Let’s make it happen</p><h2>Tell us about<br /><em>your occasion.</em></h2></div><p>Share a few details and our team will get back to you to help plan your day.</p></div><div className="contact-grid"><form className="enquiry-form" action={sendEnquiry}><label>Name<input type="text" name="name" placeholder="Your full name" autoComplete="name" required /></label><label>Phone / WhatsApp<input type="tel" name="phone" placeholder="Your number" autoComplete="tel" required /></label><label>Event type<select name="event" defaultValue=""><option value="" disabled>Select an event type</option>{['Wedding & Reception', 'Birthday & Party', 'Conference & Seminar', 'Corporate Event', 'Other'].map((type) => <option key={type}>{type}</option>)}</select></label><label>Event date<input type="date" name="date" /></label><label>Estimated guests<input type="number" name="guests" min="1" placeholder="Number of guests" /></label><label>Message<textarea name="message" rows={3} placeholder="Tell us anything else we should know" /></label><button className="button button-dark form-submit" type="submit">Send Enquiry on WhatsApp <Send size={16} /></button><p className="form-note"><MessageCircle size={14} /> Your enquiry opens in WhatsApp, ready for you to send.</p></form><aside className="contact-details"><div className="map-placeholder"><div className="map-grid" /><div className="map-pin"><MapPin size={23} /></div><p>Find us in Okuokoko</p><a href="https://maps.google.com/?q=3+Trust+Dick+Street,+Okuokoko,+Warri,+Delta+State" target="_blank" rel="noreferrer">Open in maps <ArrowUpRight size={13} /></a></div><div className="address-block"><div className="address-icon"><MapPin size={18} /></div><div><span>Visit</span><p>3 Trust Dick Street,<br />Okuokoko, Warri, Delta State.</p></div></div><div className="address-block"><div className="address-icon"><Phone size={18} /></div><div><span>Call or WhatsApp</span><p><a href="tel:+2348135841358">0813 584 1358</a><br /><a href="tel:+2347016788108">0701 678 8108</a></p></div></div><div className="address-block"><div className="address-icon"><Clock3 size={18} /></div><div><span>We’re open</span><p>Open 24/7</p></div></div><div className="address-block"><div className="address-icon"><Instagram size={18} /></div><div><span>Follow along</span><p><a href="https://instagram.com/de_coastal_place" target="_blank" rel="noreferrer">@de_coastal_place <ArrowUpRight size={13} /></a></p></div></div><div className="exterior-thumb"><Image src="/images/exterior.jpg" alt="Exterior of De Coastal Place" fill sizes="240px" /><span>Welcome to De Coastal Place</span></div></aside></div></div></section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><a href="#top" className="brand"><Image src="/images/logo.png" width={152} height={60} alt="De Coastal Place logo" /></a><p>Luxury. Leisure. Lifestyle.</p><a href="#contact" className="button button-primary">Plan Your Event <ArrowRight size={15} /></a></div><div className="footer-column"><h3>Visit</h3><p>3 Trust Dick Street,<br />Okuokoko, Warri,<br />Delta State, Nigeria.</p><span className="footer-open"><Clock3 size={14} /> Open 24/7</span></div><div className="footer-column"><h3>Talk to us</h3><a href="tel:+2348135841358">0813 584 1358</a><a href="tel:+2347016788108">0701 678 8108</a><a href="https://instagram.com/de_coastal_place" target="_blank" rel="noreferrer"><Instagram size={15} /> @de_coastal_place</a></div><div className="footer-column footer-explore"><h3>Explore</h3><div>{[['Events','#events'],['The Hall','#hall'],['Lounge','#lounge'],['Rooms','#rooms'],['Menu','#dine'],['Gallery','#gallery'],['FAQ','#faq'],['Contact','#contact']].map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} De Coastal Place. All rights reserved.</span><span>Website by <a href="#top">Lintel.</a></span><a className="back-top" href="#top">Back to top <ArrowDown size={13} /></a></div></div></footer>

    <a className="floating-whatsapp" href={`https://wa.me/${phone}?text=${encodeURIComponent('Hello De Coastal Place, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={22} /></a>
    <div className="mobile-action-bar"><a href={`tel:+${phone}`}><Phone size={17} /> Call</a><a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hello De Coastal Place, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp Us</a></div>
    {lightbox && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><X /></button><div className="lightbox-image" onClick={(event) => event.stopPropagation()}><Image src={lightbox} alt="Expanded venue gallery image" fill sizes="100vw" /></div></div>}
  </>;
}
