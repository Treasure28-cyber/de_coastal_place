import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (typeof data.website === 'string' && data.website.trim()) return NextResponse.json({ accepted: true });
    const service = typeof data.serviceName === 'string' ? data.serviceName.trim().slice(0, 80) : '';
    const name = typeof data.name === 'string' ? data.name.trim().slice(0, 120) : '';
    const phone = typeof data.phone === 'string' ? data.phone.trim().slice(0, 40) : '';
    const message = typeof data.whatsappMessage === 'string' ? data.whatsappMessage.slice(0, 5000) : '';
    if (!service || !name || !phone || !message) return NextResponse.json({ error: 'Please complete the required enquiry details.' }, { status: 400 });
    if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_TO_EMAIL || !process.env.ENQUIRY_FROM_EMAIL) return NextResponse.json({ accepted: true, emailConfigured: false });
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL, to: [process.env.ENQUIRY_TO_EMAIL], subject: `Website enquiry: ${service}`, text: message }),
    });
    if (!response.ok) return NextResponse.json({ accepted: true, emailSent: false }, { status: 202 });
    return NextResponse.json({ accepted: true, emailSent: true });
  } catch {
    return NextResponse.json({ error: 'We could not process that enquiry. Please contact us on WhatsApp or phone.' }, { status: 400 });
  }
}
