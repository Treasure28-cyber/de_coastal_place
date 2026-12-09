'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export type GalleryPhoto = { src: string; alt: string; caption: string; category: 'Hall' | 'Lounge' | 'Events' };
const filters = ['All', 'Hall', 'Lounge', 'Restaurant', 'Rooms', 'Events'] as const;

export function GalleryBrowser({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [active, setActive] = useState<number | null>(null);
  const shown = photos.map((photo, index) => ({ photo, index })).filter(({ photo }) => filter === 'All' || filter === photo.category);
  const move = useCallback((delta: number) => setActive((current) => current === null ? null : (current + delta + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null); if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); };
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, move]);
  let touchStart = 0;
  return <>
    <div className="gallery-filters" role="group" aria-label="Filter gallery">{filters.map((item) => <button key={item} type="button" className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
    {shown.length ? <div className="gallery-browser-grid">{shown.map(({ photo, index }) => <button type="button" className="gallery-thumb" key={photo.src} onClick={() => setActive(index)} aria-label={`Open image: ${photo.caption}`}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 33vw" className="photo" /><span>{photo.caption}</span></button>)}</div> : <div className="gallery-empty"><p className="eyebrow">More photos coming</p><h2>No {filter.toLowerCase()} photos are available yet.</h2><p>Ask us about these spaces while we add more photographs.</p></div>}
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActive(null)} onTouchStart={(event) => { touchStart = event.touches[0].clientX; }} onTouchEnd={(event) => { const difference = event.changedTouches[0].clientX - touchStart; if (Math.abs(difference) > 50) move(difference < 0 ? 1 : -1); }}><button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setActive(null)}><X /></button><button type="button" className="lightbox-prev" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); move(-1); }}><ChevronLeft /></button><figure onClick={(event) => event.stopPropagation()}><div className="lightbox-image"><Image src={photos[active].src} alt={photos[active].alt} fill sizes="90vw" className="photo" priority /></div><figcaption>{photos[active].caption}</figcaption></figure><button type="button" className="lightbox-next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); move(1); }}><ChevronRight /></button></div>}
  </>;
}
