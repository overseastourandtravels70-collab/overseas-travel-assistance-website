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
    'GoogleOther',
    'Google-CloudVertexBot',
    'PerplexityBot',
    'Perplexity-User',
    'CCBot',
    'Meta-ExternalAgent',
    'Meta-ExternalFetcher',
    'FacebookBot',
    'Bytespider',
    'Amazonbot',
    'Applebot-Extended',
    'cohere-ai',
    'cohere-training-data-crawler',
    'Diffbot',
    'YouBot',
    'DuckAssistBot',
    'Timpibot',
    'ImagesiftBot',
    'AI2Bot',
    'Ai2Bot-Dolma',
    'omgili',
    'omgilibot',
    'MistralAI-User',
    'DeepSeekBot',
    'PetalBot',
  ];

  return {
    rules: [
      ...aiBots.map((bot) => ({
        userAgent: bot,
        disallow: '/',
      })),
      {
        userAgent: ['Googlebot', 'Bingbot'],
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/infinityfree/',
          '/code.html',
          '/standalone.html',
          '/llms.txt',
          '/llms-full.txt',
          '/.well-known/mcp',
          '/.well-known/mcp.json',
          '/.well-known/ai-plugin.json',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
