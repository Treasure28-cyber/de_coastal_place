import type { Metadata } from 'next';
import BookForm from './book-form';

export const metadata: Metadata = { title: 'Book or Enquire | De Coastal Place, Warri', description: 'Request an event date or hotel room at De Coastal Place in Okuokoko, Warri. Send your details on WhatsApp for the venue team to confirm.', alternates: { canonical: '/book' }, openGraph: { title: 'Book or Enquire | De Coastal Place', description: 'Send a request for an event, room or table at De Coastal Place.', url: '/book', images: ['/images/og-image.png'] }, twitter: { card: 'summary_large_image', images: ['/images/og-image.png'] } };

export default function BookPage() { return <BookForm />; }
