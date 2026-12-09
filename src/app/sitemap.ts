import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site-url';

const routes = ['', '/events', '/restaurant', '/rooms', '/gallery', '/book', '/contact'];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: route === '' ? 'weekly' : 'monthly', priority: route === '' ? 1 : 0.7 }));
}
