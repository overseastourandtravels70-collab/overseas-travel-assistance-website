import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://overseastravelsassistance.com'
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
