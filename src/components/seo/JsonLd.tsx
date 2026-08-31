export function JsonLd() {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'http://localhost:3000';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Physician',
        '@id': `${siteUrl}/#physician`,
        name: 'Dr. Saurabh Biswas',
        description:
          'Consultant Interventional Cardiologist specializing in coronary angioplasties, cardiac pacing, valvular care, heart failure and preventative diagnostics.',
        medicalSpecialty: 'Cardiovascular',
        url: siteUrl,
        image: `${siteUrl}/assets/cardiac_tissue_bokeh.jpg`,
        telephone: '+91 98300 12345',
        email: 'appointments@drbiswascardiology.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          postalCode: '700091',
          addressCountry: 'IN',
        },
        areaServed: 'IN',
        openingHours: 'Mo-Fr 09:00-17:00',
      },
      {
        '@type': 'MedicalClinic',
        '@id': `${siteUrl}/#clinic`,
        name: 'Biswas Heart Care Clinic',
        url: siteUrl,
        telephone: '+91 98300 12345',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          postalCode: '700091',
          addressCountry: 'IN',
        },
        physician: {
          '@id': `${siteUrl}/#physician`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Dr. Saurabh Biswas Cardiology',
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
