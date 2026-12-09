'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { eventOptions, venue } from '@/data/venue';

function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function QuickEnquiry() {
  const [type, setType] = useState('');
  const [date, setDate] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const occasion = eventOptions.find((item) => item.id === type)?.label ?? 'Event';
    const message = `Hello De Coastal Place, I would like to ask about a date for a ${occasion}.\n\nPreferred date: ${date}\n\nPlease let me know if it may be available.`;
    window.open(`https://wa.me/${venue.phones[0].replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
  return <form className="quick-enquiry" onSubmit={submit}><label>Event type<select required value={type} onChange={(event) => setType(event.target.value)}><option value="">Choose an occasion</option>{eventOptions.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}</select></label><label>Preferred date<input required type="date" min={localDate()} value={date} onChange={(event) => setDate(event.target.value)} /></label><button className="button button-primary" type="submit"><MessageCircle size={18} /> Ask on WhatsApp <ArrowRight size={18} /></button></form>;
}
