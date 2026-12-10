import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://ais-pre-gqysrjwbdtfok7nmv76x7s-695677259775.asia-northeast1.run.app'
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
