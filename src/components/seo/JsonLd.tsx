import { IMAGES } from '@/lib/imagekit';
import { getSiteWideSettings } from '@/lib/supabase/queries';
import { googleReviews, googleReviewsMeta, formatRating } from '@/data/googleReviews';

export async function JsonLd() {
  const envUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);

  const siteUrl = (settings?.site_url || envUrl).replace(/\/$/, '');
  const doctorName = settings?.doctor_name || 'Dr. Saurabh Biswas';
  const specialty = settings?.doctor_specialty || 'Consultant Interventional Cardiologist';
  const clinicName = settings?.clinic_name || 'Biswas Heart Care Clinic';
  const phone = settings?.doctor_phone || '+91 7015731540';
  const email = settings?.doctor_email || 'doctors.beyond.medicine.india@gmail.com';
  const openingHours = settings?.opening_hours || 'Mo-Fr 09:00-17:00';
  const ogImage = settings?.default_og_image || IMAGES.landing;

  const streetAddress =
    settings?.clinic_address || 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake';
  const addressLocality = settings?.clinic_city || 'Kolkata';
  const addressRegion = settings?.clinic_region || 'West Bengal';
  const postalCode = settings?.clinic_postal_code || '700091';
  const addressCountry = settings?.clinic_country || 'IN';

  // Star rating taken from the Google Business Profile listing. Keep in sync
  // with src/data/googleReviews.ts — that file is the single source of truth.
  const aggregateRating = {
    '@type': 'AggregateRating',
    ratingValue: formatRating(googleReviewsMeta.ratingValue),
    reviewCount: String(googleReviewsMeta.reviewCount),
    ratingCount: String(googleReviewsMeta.reviewCount),
    bestRating: String(googleReviewsMeta.bestRating),
    worstRating: String(googleReviewsMeta.worstRating),
  };

  // Individual reviews are only published when they carry a real date.
  const reviewNodes = googleReviews
    .filter((review) => Boolean(review.publishedAt))
    .map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.authorName,
      },
      datePublished: review.publishedAt,
      reviewBody: review.text,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(review.rating),
        bestRating: String(googleReviewsMeta.bestRating),
        worstRating: String(googleReviewsMeta.worstRating),
      },
    }));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Physician',
        '@id': `${siteUrl}/#physician`,
        name: doctorName,
        description: specialty,
        medicalSpecialty: 'Cardiovascular',
        url: siteUrl,
        image: `${siteUrl}${ogImage}`,
        telephone: phone,
        email,
        address: {
          '@type': 'PostalAddress',
          streetAddress,
          addressLocality,
          addressRegion,
          postalCode,
          addressCountry,
        },
        areaServed: 'IN',
        openingHours,
        aggregateRating,
        review: reviewNodes,
      },
      {
        '@type': 'MedicalClinic',
        '@id': `${siteUrl}/#clinic`,
        name: clinicName,
        url: siteUrl,
        telephone: phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress,
          addressLocality,
          addressRegion,
          postalCode,
          addressCountry,
        },
        physician: {
          '@id': `${siteUrl}/#physician`,
        },
        aggregateRating,
        review: reviewNodes,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: doctorName,
        inLanguage: 'en',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
