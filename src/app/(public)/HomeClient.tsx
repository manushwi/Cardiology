'use client';

import React from 'react';
import { IMAGES } from '@/lib/imagekit';
import { ScrollAnimation } from '@/components/ScrollAnimation';

import { useBooking } from '@/components/layout/PublicLayout';
import { siteData } from '@/data/siteData';
import { googleReviewsMeta, formatRating } from '@/data/googleReviews';
import type { SiteWideSettings } from '@/types';

// Section components imports
import { Hero } from '@/components/layout/Hero';
import { VideoReel } from '@/components/ui/VideoReel';
import { GalleryPreview } from '@/components/ui/GalleryPreview';
import { WhoWeHelp } from '@/components/ui/WhoWeHelp';
import { Awards } from '@/components/ui/Awards';
import { FreeConsultation } from '@/components/ui/FreeConsultation';
import { AdvancedCardiacInterventions } from '@/components/ui/AdvancedCardiacInterventions';
import { InstagramReels } from '@/components/ui/InstagramReels';
import { YouTubeVideos } from '@/components/ui/YouTubeVideos';

interface HomeClientProps {
  children: React.ReactNode;
  siteWide?: Partial<SiteWideSettings>;
}

export default function HomeClient({ children, siteWide = {} }: HomeClientProps) {
  const openBooking = useBooking();

  const handleOpenBookingSafe = (reason = '') => {
    openBooking(reason);
  };

  const envUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const siteUrl = (siteWide.site_url || envUrl).replace(/\/$/, '');
  const doctorName = siteWide.doctor_name || siteData.doctor.name;
  const specialty = siteWide.doctor_specialty || siteData.doctor.title;
  const phone = siteWide.doctor_phone || siteData.doctor.phone;
  const email = siteWide.doctor_email || siteData.doctor.email;
  const clinicName = siteWide.clinic_name || 'Biswas Heart Care Clinic';
  const streetAddress =
    siteWide.clinic_address || 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake';
  const addressLocality = siteWide.clinic_city || 'Kolkata';
  const addressRegion = siteWide.clinic_region || 'West Bengal';
  const postalCode = siteWide.clinic_postal_code || '700091';
  const addressCountry = siteWide.clinic_country || 'IN';
  const logo = siteWide.default_og_image
    ? siteWide.default_og_image.startsWith('http')
      ? siteWide.default_og_image
      : `${siteUrl}${siteWide.default_og_image}`
    : IMAGES.landing;

  return (
    <>
      {/* 1. SEO Structured JSON-LD Data Schema (Physician type) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Physician',
            name: doctorName,
            medicalSpecialty: 'CardiovascularDisease',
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
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '22.5726',
              longitude: '88.4358',
            },
            url: siteUrl,
            logo,
            priceRange: '$$',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: formatRating(googleReviewsMeta.ratingValue),
              reviewCount: String(googleReviewsMeta.reviewCount),
              ratingCount: String(googleReviewsMeta.reviewCount),
              bestRating: String(googleReviewsMeta.bestRating),
              worstRating: String(googleReviewsMeta.worstRating),
            },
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
      <Hero onOpenBooking={() => handleOpenBookingSafe()} />

      {/* 03 — HEART SCROLL ANATOMY EXPERIENCE (kept) */}
      <section className="relative">
        <ScrollAnimation
          totalFrames={145}
          imageFolderPath="/assets/Scroll animation main"
          mobileTotalFrames={147}
          mobileImageFolderPath="/assets/scroll-animation-mobile-web"
          mobileFramePrefix=""
          mobileFramePad={0}
          framePrefix="ezgif-frame-"
          framePad={3}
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

      {/* 10.5 — INSTAGRAM REELS */}
      <InstagramReels />

      {/* 10.6 — YOUTUBE VIDEOS */}
      <YouTubeVideos />

      {/* 11 — TESTIMONIALS */}
      {children}

      {/* 13 — FREE CONSULTATION CTA */}
      <FreeConsultation />
    </>
  );
}
