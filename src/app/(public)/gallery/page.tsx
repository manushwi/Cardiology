import { IMAGES } from '@/lib/imagekit';
import type { Metadata } from 'next';
import { getGalleryImages, getSEOMetadata, getSiteWideSettings } from '@/lib/supabase/queries';
import { GalleryPageClient } from './GalleryPageClient';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const seo = await getSEOMetadata('/gallery').catch(() => null);

  const title = seo?.meta_title || 'Gallery | Dr. Saurabh Biswas';
  const description =
    seo?.meta_description ||
    'Explore our medical gallery — a visual showcase of Dr. Saurabh Biswas Cardiology practice, procedures, clinic and more.';
  const canonical = seo?.canonical_url || '/gallery';
  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const defaultOgImage = settings?.default_og_image || IMAGES.landing;

  return {
    title,
    description,
    keywords: (seo?.keywords || []).filter(Boolean),
    alternates: { canonical: `${siteUrl}${canonical}` },
    robots: seo ? { index: seo.is_indexable, follow: seo.is_indexable } : undefined,
    openGraph: {
      url: `${siteUrl}${canonical}`,
      title: ogTitle,
      description: ogDescription,
      images: seo?.og_image ? [seo.og_image] : [defaultOgImage],
    },
  };
}

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const images = await getGalleryImages(true);
  return <GalleryPageClient images={images} />;
}
