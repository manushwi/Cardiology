import type { MetadataRoute } from 'next';
import { procedures } from '@/data/procedures';
import { getGalleryImages } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com').replace(
    /\/$/,
    ''
  );
  const now = new Date();

  // Attach published gallery images to the gallery page (image sitemap entries).
  const galleryImages = await getGalleryImages(true).catch(() => []);
  const galleryEntry: MetadataRoute.Sitemap[number] = {
    url: `${siteUrl}/gallery`,
    lastModified: galleryImages.length > 0 ? new Date(galleryImages[0]!.updated_at) : now,
    changeFrequency: 'weekly',
    priority: 0.6,
    images: galleryImages.slice(0, 100).map((img) => img.image_url),
  };

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    galleryEntry,
    {
      url: `${siteUrl}/book-appointment`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  // Procedure pages carry their (non-animated) image so engines can index them.
  const procedurePages: MetadataRoute.Sitemap = procedures.map((procedure) => ({
    url: `${siteUrl}/procedures/${procedure.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
    images: String(procedure.image).includes('.gif') ? [] : [procedure.image],
  }));

  return [...staticPages, ...procedurePages];
}
