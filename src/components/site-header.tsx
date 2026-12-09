'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BedDouble, ChevronDown, Menu, Utensils, Warehouse, X } from 'lucide-react';

const services = [
  { href: '/events', title: 'Event Centre', description: 'Hall and lounge for weddings, parties and corporate events', Icon: Warehouse },
  { href: '/restaurant', title: 'Restaurant & Bar', description: 'Food, drinks and good company', Icon: Utensils },
  { href: '/rooms', title: 'Hotel Rooms', description: 'Stay on site, steps from the celebration', Icon: BedDouble },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <header className={`site-header ${scrolled || open ? 'is-solid' : ''}`}>
    <div className="nav-wrap">
      <Link href="/" className="brand" aria-label="De Coastal Place home"><Image src="/images/logo.png" width={180} height={92} alt="De Coastal Place" priority sizes="(max-width: 700px) 128px, 152px" /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/">Home</Link>
        <div className="services-menu" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={16} /></button>
          {servicesOpen && <div className="services-dropdown">{services.map(({ href, title, description, Icon }) => <Link href={href} key={href} onClick={() => setServicesOpen(false)}><Icon size={20} /><span><b>{title}</b><small>{description}</small></span></Link>)}</div>}
        </div>
        <Link href="/gallery">Gallery</Link><Link href="/contact">Contact</Link><Link href="/book" className="button button-primary nav-cta">Book Now</Link>
      </nav>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">
      <Link href="/" onClick={() => setOpen(false)}>Home</Link>
      <button type="button" className="mobile-services-toggle" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={18} /></button>
      {servicesOpen && <div className="mobile-services">{services.map(({ href, title, description, Icon }) => <Link href={href} key={href} onClick={() => setOpen(false)}><Icon size={22} /><span><b>{title}</b><small>{description}</small></span></Link>)}</div>}
      <Link href="/gallery" onClick={() => setOpen(false)}>Gallery</Link><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      <Link href="/book" className="button button-primary" onClick={() => setOpen(false)}>Book Now</Link>
    </nav>}
  </header>;
}
