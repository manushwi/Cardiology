'use client';

import React from 'react';
import { ScrollAnimation } from '@/components/ScrollAnimation';

import { useBooking } from '@/components/layout/PublicLayout';
import { siteData } from '@/data/siteData';

// Section components imports
import { Hero } from '@/components/layout/Hero';
import { VideoReel } from '@/components/ui/VideoReel';
import { GalleryPreview } from '@/components/ui/GalleryPreview';
import { WhoWeHelp } from '@/components/ui/WhoWeHelp';
import { Awards } from '@/components/ui/Awards';
import { FreeConsultation } from '@/components/ui/FreeConsultation';
import { AdvancedCardiacInterventions } from '@/components/ui/AdvancedCardiacInterventions';

export default function HomeClient({ children }: { children: React.ReactNode }) {
  const openBooking = useBooking();

  const handleOpenBookingSafe = (reason = '') => {
    openBooking(reason);
  };

  return (
    <>
      {/* 1. SEO Structured JSON-LD Data Schema (Physician type) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Physician',
            name: siteData.doctor.name,
            medicalSpecialty: 'CardiovascularDisease',
            telephone: siteData.doctor.phone,
            email: siteData.doctor.email,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Medical Plaza, Salt Lake, Sector 3',
              addressLocality: 'Kolkata',
              addressRegion: 'West Bengal',
              postalCode: '700091',
              addressCountry: 'IN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '22.5726',
              longitude: '88.4358',
            },
            url: 'https://drbiswascardiology.com',
            logo: 'https://drbiswascardiology.com/assets/og-default.webp',
            priceRange: '$$',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '09:00',
                closes: '17:00',
              },
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: 'Saturday',
                opens: '09:00',
                closes: '13:00',
              },
            ],
          }),
        }}
      />

      {/* 01 — HERO SECTION (near-black, reference-style) */}
      <div className="-mt-20 md:-mt-24">
        <Hero onOpenBooking={() => handleOpenBookingSafe()} />
      </div>

      {/* 03 — HEART SCROLL ANATOMY EXPERIENCE (kept) */}
      <section className="relative">
        <ScrollAnimation
          totalFrames={147}
          imageFolderPath="/assets/scroll-animation2"
          accentColor="#2e6f9e"
        ></ScrollAnimation>
      </section>

      {/* 03.5 — ADVANCED CARDIAC INTERVENTIONS */}
      <AdvancedCardiacInterventions />

      {/* 04 — GALLERY */}
      <GalleryPreview />

      {/* 05 — WHO WE HELP */}
      <WhoWeHelp />

      {/* 06 — SHOWREEL / VIDEO REEL (near-black) */}
      <VideoReel />

      {/* 10 — AWARDS */}
      <Awards />

      {/* 11 — TESTIMONIALS */}
      {children}

      {/* 13 — FREE CONSULTATION CTA */}
      <FreeConsultation />
    </>
  );
}
