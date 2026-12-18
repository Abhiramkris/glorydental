import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/private/',
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'PerplexityBot',
          'ClaudeBot',
          'Anthropic-AI',
          'Google-Extended',
          'Googlebot',
          'Bingbot',
          'Applebot-Extended',
        ],
        allow: '/',
        disallow: '/private/',
      },
    ],
    sitemap: 'https://glorydental.com/sitemap.xml',
    host: 'https://glorydental.com',
  };
}
