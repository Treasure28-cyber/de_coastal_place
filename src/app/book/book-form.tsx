'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BedDouble, Check, MessageCircle, Phone, Utensils, Warehouse } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { eventOptions, venue } from '@/data/venue';

type Service = 'event' | 'room' | 'table';
type FormDetails = { service: Service | ''; eventType: string; date: string; checkIn: string; checkOut: string; guests: string; roomType: string; rooms: boolean; lounge: boolean; food: boolean; time: string; name: string; phone: string; message: string; website: string };
const blank: FormDetails = { service: '', eventType: '', date: '', checkIn: '', checkOut: '', guests: '', roomType: '', rooms: false, lounge: false, food: false, time: '', name: '', phone: '', message: '', website: '' };
const today = new Date().toLocaleDateString('en-CA');
const phonePattern = /^((\+?234|0)[789]\d{9})$/;

function BookingFlow() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<FormDetails>(blank);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const queryString = params.toString();
  useEffect(() => {
    const query = new URLSearchParams(queryString);
    const requested = query.get('service');
    const legacyType = query.get('type');
    const service: Service | '' = requested === 'event' || requested === 'room' || (requested === 'table' && venue.booking.enableTableBooking) ? requested as Service : legacyType ? 'event' : '';
    if (service) {
      setDetails((current) => ({ ...current, service, eventType: eventOptions.some((item) => item.id === legacyType) ? legacyType! : current.eventType }));
      setStep(1);
    }
  }, [queryString]);
  const eventName = useMemo(() => eventOptions.find((item) => item.id === details.eventType)?.label ?? 'Other event', [details.eventType]);
  const serviceName = details.service === 'room' ? 'Hotel room' : details.service === 'table' ? 'Table' : 'Hall / event';
  function update<K extends keyof FormDetails>(key: K, value: FormDetails[K]) { setDetails((current) => ({ ...current, [key]: value })); setError(''); }
  function validate() {
    if (step === 0 && !details.service) return 'Choose what you would like to ask about.';
    if (step === 1) {
      if (details.service === 'event' && !details.eventType) return 'Choose the event type that is closest to your plans.';
      if (details.service === 'event' && (!details.date || details.date < today)) return 'Choose a date from today onwards.';
      if ((details.service === 'event' || details.service === 'table') && (!details.guests || Number(details.guests) < 1)) return 'Add the number of guests to continue.';
      if (details.service === 'room' && (!details.checkIn || !details.checkOut || details.checkIn < today || details.checkOut <= details.checkIn)) return 'Choose a valid check-in and check-out date.';
      if (details.service === 'table' && (!details.date || details.date < today || !details.time)) return 'Choose a future date and a time for your table request.';
    }
    if (step === 2 && !details.name.trim()) return 'Enter your name so the team knows who is enquiring.';
    if (step === 2 && !phonePattern.test(details.phone.replace(/[\s()-]/g, ''))) return 'Enter a Nigerian phone number, such as 0813 584 1358 or +234 813 584 1358.';
    return '';
  }
  function next() { const issue = validate(); if (issue) { setError(issue); return; } setError(''); setStep((value) => value + 1); }
  function whatsappMessage() {
    const heading = details.service === 'room' ? 'I would like to request a room.' : details.service === 'table' ? 'I would like to ask about a table reservation.' : 'I would like to ask about an event date.';
    const lines = [
      `Hello De Coastal Place, ${heading}`, '', `Service: ${serviceName}`,
      details.service === 'event' ? `Event type: ${eventName}` : '',
      details.service === 'room' ? `Check-in: ${details.checkIn}\nCheck-out: ${details.checkOut}` : `Date: ${details.date}`,
      details.service === 'table' ? `Preferred time: ${details.time}` : '',
      details.guests ? `Estimated guests: ${details.guests}` : '', details.service === 'room' && details.roomType ? `Room preference: ${details.roomType}` : '',
      details.service === 'event' ? `Lounge: ${details.lounge ? 'Would like to discuss' : 'Not requested'}\nRooms for guests: ${details.rooms ? 'Would like to discuss' : 'Not requested'}\nFood and drinks: ${details.food ? 'Would like to discuss' : 'Not requested'}` : '',
      `Name: ${details.name}`, `Phone / WhatsApp: ${details.phone}`, details.message.trim() ? `Message: ${details.message.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }
  async function submit() {
    if (details.website) return;
    const message = whatsappMessage();
    const whatsapp = `https://wa.me/${venue.phones[0].replace('+', '')}?text=${encodeURIComponent(message)}`;
    const popup = window.open('about:blank', '_blank');
    setSending(true);
    try { await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...details, serviceName, eventName, whatsappMessage: message }) }); } catch { /* WhatsApp remains available if email is unavailable. */ }
    if (popup) { popup.opener = null; popup.location.href = whatsapp; } else { window.location.href = whatsapp; }
    setSending(false); setSent(true);
  }

  return <SiteShell><section className="page-hero page-hero-plain booking-head"><div className="container"><p className="eyebrow">Requests are confirmed by the venue team</p><h1>What would you<br />like to book?</h1><p>Send an enquiry for an event, a room or a table. Nothing is confirmed until the venue responds.</p></div></section><section className="section section-ivory"><div className="container booking-layout"><div className="booking-main">{sent ? <div className="booking-success"><span><Check /></span><p className="eyebrow">WhatsApp message prepared</p><h2>Thanks, {details.name}.</h2><p>Your {details.service === 'room' ? 'room' : details.service === 'table' ? 'table' : 'event'} request is ready. Send the prepared message in WhatsApp to contact the venue.</p><p>We have not confirmed availability or taken payment.</p><div className="success-phones">{venue.phones.map((phone) => <a href={`tel:${phone}`} key={phone}><Phone size={18} /> {phone}</a>)}</div><Link href="/" className="text-link dark-link">Back to home <ArrowRight size={17} /></Link></div> : <>
    <div className="progress-row" aria-label={`Step ${Math.min(Math.max(step, 1), 3)} of 3`}>{['Choose service', 'Request details', 'Your contact'].map((label, index) => <div className={`progress-step ${index <= Math.min(step, 2) ? 'active' : ''}`} key={label}><span>{index < step ? <Check size={16} /> : index + 1}</span><b>{label}</b></div>)}</div>
    {step === 0 && <div className="booking-step"><p className="eyebrow">Step 1 of 3</p><h2>What would you like to book?</h2><p>Select the service you would like to ask about.</p><div className="select-cards service-select-cards">{[{id:'event',title:'Hall / Event',copy:'Ask about the Grand Hall or lounge.',Icon:Warehouse},{id:'room',title:'Hotel Room',copy:'Request a room for your stay.',Icon:BedDouble},...(venue.booking.enableTableBooking ? [{id:'table',title:'Table',copy:'Ask to reserve a table.',Icon:Utensils}] : [])].map(({id,title,copy,Icon}) => <button type="button" className={`select-card ${details.service === id ? 'selected' : ''}`} onClick={() => update('service', id as Service)} key={id}><Icon size={24} /><span><b>{title}</b><small>{copy}</small></span></button>)}</div></div>}
    {step === 1 && <div className="booking-step"><p className="eyebrow">Step 2 of 3</p><h2>{details.service === 'room' ? 'Tell us about your stay.' : details.service === 'table' ? 'When would you like to visit?' : 'Tell us about your event.'}</h2><p>These details help the team understand your request.</p><div className="form-fields">
      {details.service === 'event' && <><label>Event type<select value={details.eventType} onChange={(e) => update('eventType', e.target.value)}><option value="">Choose an event type</option>{eventOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><label>Preferred event date<input type="date" min={today} value={details.date} onChange={(e) => update('date', e.target.value)} /></label><label>Estimated guests<input type="number" min="1" inputMode="numeric" placeholder="e.g. 120" value={details.guests} onChange={(e) => update('guests', e.target.value)} /></label><label className="check-field"><input type="checkbox" checked={details.lounge} onChange={(e) => update('lounge', e.target.checked)} /><span>I would like to discuss using the lounge</span></label><label className="check-field"><input type="checkbox" checked={details.rooms} onChange={(e) => update('rooms', e.target.checked)} /><span>I would like to discuss rooms for guests</span></label><label className="check-field"><input type="checkbox" checked={details.food} onChange={(e) => update('food', e.target.checked)} /><span>I would like to discuss food and drinks</span></label></>}
      {details.service === 'room' && <><label>Check-in date<input type="date" min={today} value={details.checkIn} onChange={(e) => update('checkIn', e.target.value)} /></label><label>Check-out date<input type="date" min={details.checkIn || today} value={details.checkOut} onChange={(e) => update('checkOut', e.target.value)} /></label><label>Number of guests<input type="number" min="1" inputMode="numeric" placeholder="e.g. 2" value={details.guests} onChange={(e) => update('guests', e.target.value)} /></label><label>Room preference <span className="optional">Optional</span><select value={details.roomType} onChange={(e) => update('roomType', e.target.value)}><option value="">No preference / ask me</option>{venue.roomTypes.map((room) => <option key={room.name} value={room.name}>{room.name}</option>)}</select></label></>}
      {details.service === 'table' && <><label>Date<input type="date" min={today} value={details.date} onChange={(e) => update('date', e.target.value)} /></label><label>Preferred time<input type="time" value={details.time} onChange={(e) => update('time', e.target.value)} /></label><label>Party size<input type="number" min="1" inputMode="numeric" value={details.guests} onChange={(e) => update('guests', e.target.value)} /></label></>}
    </div></div>}
    {step === 2 && <div className="booking-step"><p className="eyebrow">Step 3 of 3</p><h2>Your contact details.</h2><p>The team can use these details to follow up on your request.</p><div className="form-fields"><label>Your name<input type="text" autoComplete="name" value={details.name} onChange={(e) => update('name', e.target.value)} /></label><label>Phone or WhatsApp<input type="tel" autoComplete="tel" placeholder="0813 584 1358" value={details.phone} onChange={(e) => update('phone', e.target.value)} /></label><label>Message <span className="optional">Optional</span><textarea rows={4} value={details.message} onChange={(e) => update('message', e.target.value)} /></label><label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={details.website} onChange={(e) => update('website', e.target.value)} /></label></div></div>}
    {step === 3 && <div className="booking-step"><p className="eyebrow">Review your request</p><h2>Check the details.</h2><div className="booking-summary"><p><span>Service</span><b>{serviceName}</b></p>{details.service === 'event' && <p><span>Event type</span><b>{eventName}</b></p>}{details.service === 'room' ? <><p><span>Check-in</span><b>{details.checkIn}</b></p><p><span>Check-out</span><b>{details.checkOut}</b></p></> : <p><span>Date</span><b>{details.date}</b></p>}<p><span>{details.service === 'table' ? 'Party size' : 'Guests'}</span><b>{details.guests}</b></p>{details.service === 'room' && details.roomType && <p><span>Room preference</span><b>{details.roomType}</b></p>}{details.service === 'event' && <p><span>Other requests</span><b>{[details.lounge && 'Lounge', details.rooms && 'Guest rooms', details.food && 'Food and drinks'].filter(Boolean).join(', ') || 'None'}</b></p>}<p><span>Contact</span><b>{details.name} · {details.phone}</b></p></div><p className="summary-note">This sends a request. The venue will confirm availability directly; no payment is taken here.</p><button type="button" onClick={submit} disabled={sending} className="button button-dark submit-booking"><MessageCircle size={19} /> {sending ? 'Preparing message…' : 'Send on WhatsApp'}</button><a className="call-link" href={`tel:${venue.phones[0]}`}><Phone size={17} /> Call us instead</a></div>}
    {error && <p className="field-error" role="alert">{error}</p>}{step < 3 && <div className="step-actions">{step > 0 && <button className="back-button" type="button" onClick={() => { setError(''); setStep((value) => value - 1); }}><ArrowLeft size={17} /> Back</button>}<button type="button" className="button button-dark" onClick={next}>Continue <ArrowRight size={17} /></button></div>}
  </>}</div><aside className="booking-aside"><p className="eyebrow">De Coastal Place</p><h2>One address in Okuokoko.</h2><p>Event spaces, a restaurant and bar, and rooms are all at:</p><address>{venue.address}</address><p className="aside-note">Requests are reviewed by the venue team. Your date or room is not confirmed until they respond.</p></aside></div></section>
    <section className="section section-dark"><div className="container"><p className="eyebrow">A clear process</p><h2>From enquiry to next steps.</h2><div className="process-grid">{[['01','Share your request','Choose an event, room or table enquiry and send the details you know.'],['02','The venue checks','The team reviews availability and discusses any options with you.'],['03','Confirm directly','Agree the arrangements with De Coastal Place before making plans.']].map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>
    <section className="section section-ivory"><div className="container split-intro"><div><p className="eyebrow">Prefer to speak?</p><h2>Call the venue team.</h2></div><div><p className="lead-copy">You can call either number for help with your enquiry.</p><div className="success-phones">{venue.phones.map((phone) => <a href={`tel:${phone}`} key={phone}><Phone size={18} /> {phone}</a>)}</div><Link href="/contact" className="text-link dark-link">Address and directions <ArrowRight size={17} /></Link></div></div></section>
  </SiteShell>;
}

export default function BookForm() { return <Suspense fallback={<div className="booking-loading">Loading booking options…</div>}><BookingFlow /></Suspense>; }
