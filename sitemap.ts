import { MetadataRoute } from 'next';
import { cities } from './data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://besteriptv.shop';
  const today = new Date().toISOString().split('T')[0];

  const staticPages = [
    '',
    '/agb',
    '/datenschutz',
    '/dmca',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: today,
    changeFrequency: 'daily' as const,
    priority: 1,
  }));

  const cityPages = cities.map(city => ({
    url: `${baseUrl}/${city.Slug}`,
    lastModified: today,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...cityPages];
}
