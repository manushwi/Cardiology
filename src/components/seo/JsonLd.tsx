import { IMAGES } from '@/lib/imagekit';
import { getSiteWideSettings } from '@/lib/supabase/queries';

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
