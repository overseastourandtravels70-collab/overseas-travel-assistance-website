import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://overseastravelsassistance.com'
  ).replace(/\/$/, '');

  const lastModified = new Date('2026-12-01T00:00:00Z');

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/sitemap.html`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}
