import { MessageCircle, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { venue } from '@/data/venue';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader /><main>{children}</main><SiteFooter />
    <a className="floating-whatsapp" href={`https://wa.me/${venue.phones[0].replace('+', '')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
    <div className="mobile-action-bar"><a href={`tel:${venue.phones[0]}`}><Phone size={18} /> Call</a><a href={`https://wa.me/${venue.phones[0].replace('+', '')}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a><a href="/book">Book</a></div>
  </>;
}
