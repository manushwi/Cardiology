import type { MetadataRoute } from 'next';
import { procedures } from '@/data/procedures';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'http://localhost:3000';
  const baseUrl = siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticPages = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/book-appointment`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ];

  const procedurePages = procedures.map((procedure) => ({
    url: `${baseUrl}/procedures/${procedure.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...procedurePages];
}
