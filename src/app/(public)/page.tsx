import { IMAGES } from '@/lib/imagekit';
export const dynamic = 'force-dynamic';

import { Metadata } from 'next';
import HomeClient from './HomeClient';
import { JsonLd } from '@/components/seo/JsonLd';
import Testimonials from '@/components/ui/Testimonials';
import { getSEOMetadata, getSiteWideSettings } from '@/lib/supabase/queries';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const seo = await getSEOMetadata('/').catch(() => null);

  const title =
    seo?.meta_title ||
    settings?.default_og_title ||
    'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician';
  const description =
    seo?.meta_description ||
    (settings?.default_og_description ?? '') ||
    'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.';
  const canonical = seo?.canonical_url || '/';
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

export default async function HomePage() {
  const seo = await getSEOMetadata('/').catch(() => null);
  const siteWide = await getSiteWideSettings().catch(() => null);
  const structuredData =
    seo?.structured_data && typeof seo.structured_data === 'object'
      ? JSON.stringify(seo.structured_data)
      : null;

  return (
    <>
      <JsonLd />
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      )}
      <HomeClient siteWide={siteWide ?? undefined}>
        <Testimonials />
      </HomeClient>
    </>
  );
}
