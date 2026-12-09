export const venue = {
  name: 'De Coastal Place',
  tagline: 'Luxury. Leisure. Lifestyle.',
  address: '3 Trust Dick Street, Okuokoko, Warri, Delta State, Nigeria',
  phones: ['+2348135841358', '+2347016788108'],
  instagram: 'de_coastal_place',
  openHours: null as string | null,
  hallCapacity: null as number | null,
  roomFromPriceNgn: null as number | null,
  hasBackupPower: null as boolean | null,
  hasParking: null as boolean | null,
  googleReviews: [] as { author: string; text: string }[],
  booking: {
    mode: 'request' as const,
    enableTableBooking: false,
    offersSiteVisits: null as boolean | null,
    eventDepositInfo: null as string | null,
    roomCheckInTime: null as string | null,
  },
  eventTypesConfirmed: ['wedding', 'birthday', 'conference', 'corporate', 'other'] as const,
  roomTypes: [] as { name: string; description: string; priceNgn: number | null; amenities: string[]; photos: string[] }[],
  menuCategories: [] as { name: string; items: { name: string; priceNgn: number | null }[] }[],
};

export const imageConfig = {
  hero: { src: '/images/hall-1.webp', alt: 'The grand hall set for a celebration beneath crystal chandeliers.', caption: 'The Grand Hall' },
  hall: [
    { src: '/images/hall-2.webp', alt: 'Round tables and gold chairs arranged beneath the hall chandelier.', caption: 'A round-table layout in the hall.' },
    { src: '/images/hall-1.webp', alt: 'Crystal chandeliers above the event hall.', caption: 'Crystal chandeliers' },
  ],
  lounge: [
    { src: '/images/lounge-1.webp', alt: 'Blue velvet lounge booths in the restaurant and bar area.', caption: 'The lounge' },
    { src: '/images/lounge-3.webp', alt: 'A blue velvet booth in the lounge.', caption: 'A booth in the lounge' },
  ],
  reception: { src: '/images/reception.webp', alt: 'The reception desk at De Coastal Place.', caption: 'Reception' },
  exterior: { src: '/images/exterior.webp', alt: 'The exterior of De Coastal Place in daylight.', caption: 'De Coastal Place' },
  rooms: [] as { src: string; alt: string; caption: string }[],
  food: [] as { src: string; alt: string; caption: string }[],
} as const;

export const eventOptions = [
  { id: 'wedding', label: 'Wedding & Reception', description: 'Host your reception under crystal chandeliers. Ask about rooms for family travelling from afar.' },
  { id: 'birthday', label: 'Birthday & Party', description: 'Whether it is a surprise or a milestone, take the hall or lounge and celebrate together.' },
  { id: 'conference', label: 'Conference & Seminar', description: 'A spacious hall with a feature wall ready for your screen, banner or backdrop.' },
  { id: 'corporate', label: 'Corporate Event', description: 'Launch, train or celebrate in one venue. Ask about rooms for visiting colleagues.' },
  { id: 'other', label: 'Other', description: 'Tell us what you are planning and we can discuss the details.' },
] as const;
