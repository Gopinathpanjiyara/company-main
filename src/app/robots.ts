import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/careers/apply/',
        '/careers/apply/*',
      ],
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://scarflow.com'}/sitemap.xml`,
  };
} 