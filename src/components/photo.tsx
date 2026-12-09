import Image from 'next/image';

type PhotoData = { src: string; alt: string; caption?: string };

export function PhotoCard({ photo, sizes = '(max-width: 700px) 100vw, 50vw', priority = false }: { photo: PhotoData; sizes?: string; priority?: boolean }) {
  return <figure className="photo-card"><div className="photo-frame"><Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="photo" /></div>{photo.caption && <figcaption>{photo.caption}</figcaption>}</figure>;
}
