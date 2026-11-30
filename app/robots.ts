import type { MetadataRoute } from 'next';
import { resolveSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveSiteUrl();

  return {
    rules: [
      {
        userAgent: [
          'Googlebot',
          'Googlebot-Image',
          'Google-Extended',
          'Bingbot',
          'Applebot',
          'Applebot-Extended',
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-Web',
          'anthropic-ai',
          'cohere-ai',
          'Meta-ExternalAgent',
          'DuckAssistBot',
          'YouBot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/api/ai-context'],
        disallow: ['/_next/'],
      },
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt', '/api/ai-context'],
        disallow: ['/_next/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
