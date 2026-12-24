import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://techtycoons.com/sitemap.xml', host: 'https://techtycoons.com' };
}
