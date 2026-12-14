import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://overseastravelsassistance.com'
  ).replace(/\/$/, '');

  const aiBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-Web',
    'Claude-SearchBot',
    'Claude-User',
    'anthropic-ai',
    'Google-Extended',
    'PerplexityBot',
    'Perplexity-User',
    'CCBot',
    'Meta-ExternalAgent',
    'Applebot-Extended',
    'Amazonbot',
    'DuckAssistBot',
    'cohere-ai',
  ];

  return {
    rules: [
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
      })),
      {
        userAgent: ['Googlebot', 'Bingbot'],
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt', '/.well-known/mcp/server-card.json'],
        disallow: ['/api/', '/infinityfree/', '/code.html', '/standalone.html'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
