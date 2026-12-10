import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://ais-pre-gqysrjwbdtfok7nmv76x7s-695677259775.asia-northeast1.run.app'
  ).replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/infinityfree/', '/code.html', '/standalone.html'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
