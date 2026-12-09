'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { venue } from '@/data/venue';

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = ['Hello De Coastal Place, I have a general enquiry.', '', `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Organisation: ${data.get('organisation') || 'Not provided'}`, `Enquiry: ${data.get('message')}`];
    const href = `https://wa.me/${venue.phones[0].replace('+', '')}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(href, '_blank', 'noopener,noreferrer'); setSent(true);
  }
  return <form className="form-fields contact-form" onSubmit={submit}><label>Your name<input required name="name" autoComplete="name" /></label><label>Phone or WhatsApp<input required type="tel" name="phone" autoComplete="tel" /></label><label>Organisation <span className="optional">Optional</span><input name="organisation" autoComplete="organization" /></label><label>Your enquiry<textarea required name="message" rows={4} /></label><button className="button button-dark" type="submit"><MessageCircle size={18} /> {sent ? 'Send another message' : 'Continue on WhatsApp'} <ArrowRight size={18} /></button><p className="form-help">Your message opens in WhatsApp for you to send.</p></form>;
}
