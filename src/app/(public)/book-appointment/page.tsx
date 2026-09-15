import { IMAGES } from '@/lib/imagekit';
import type { Metadata } from 'next';
import { getSEOMetadata, getSiteWideSettings } from '@/lib/supabase/queries';
import { BookAppointmentRedirect } from './BookAppointmentRedirect';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const seo = await getSEOMetadata('/book-appointment').catch(() => null);

  const title = seo?.meta_title || 'Book an Appointment | Dr. Saurabh Biswas';
  const description =
    seo?.meta_description ||
    'Book an appointment with Dr. Saurabh Biswas, Consultant Interventional Cardiologist. Online booking for consultations in Kolkata.';
  const canonical = seo?.canonical_url || '/book-appointment';
  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const ogImage = seo?.og_image || settings?.default_og_image || IMAGES.landing;
  const siteName = settings?.site_name || 'Dr. Saurabh Biswas | Cardiology';

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: (seo?.keywords || []).filter(Boolean),
    alternates: { canonical: `${siteUrl}${canonical}` },
    robots: seo ? { index: seo.is_indexable, follow: seo.is_indexable } : undefined,
    openGraph: {
      type: 'website',
      url: `${siteUrl}/book-appointment`,
      siteName,
      title: ogTitle,
      description: ogDescription,
      images: [{ url: ogImage, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export default function BookAppointmentPage() {
  return <BookAppointmentRedirect />;
}
