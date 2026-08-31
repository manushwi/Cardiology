'use client';

import React from 'react';
import { ScrollAnimation } from '@/components/ScrollAnimation';

import { useBooking } from '@/components/layout/PublicLayout';
import { siteData } from '@/data/siteData';

// Section components imports
import { Hero } from '@/components/layout/Hero';
import { VideoReel } from '@/components/ui/VideoReel';
import { ArticlesGrid } from '@/components/ui/ArticlesGrid';
import { CasesCarousel } from '@/components/ui/CasesCarousel';
import { WhoWeHelp } from '@/components/ui/WhoWeHelp';
import { DevelopmentSteps } from '@/components/ui/DevelopmentSteps';
import { Awards } from '@/components/ui/Awards';
import { FreeConsultation } from '@/components/ui/FreeConsultation';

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
      <Hero onOpenBooking={() => handleOpenBookingSafe()} />

      {/* 02 — INTRO QUOTE (reference-style large italic) */}
      <section
        id="about"
        className="bg-dark-bg px-6 py-24 text-white md:px-12 md:py-32"
        aria-labelledby="intro-quote"
      >
        <div className="mx-auto max-w-[1100px]">
          <p id="intro-quote" className="ref-quote">
            Our specialists create sophisticated 3D visualizations focused on heart conditions,
            cardiological concepts related to their diagnosis and treatment, and the mechanisms of
            the tools and devices used by field specialists.
          </p>
        </div>
      </section>

      {/* 03 — HEART SCROLL ANATOMY EXPERIENCE (kept) */}
      <section className="relative">
        <ScrollAnimation
          totalFrames={25}
          imageFolderPath="/assets/scroll-animation"
          accentColor="#FF5733"
        >
          {/* Any content below the scroll animation goes here */}
          <section className="px-6 py-20">
            <h2>More Content Below</h2>
          </section>
        </ScrollAnimation>
      </section>

      {/* 04 — OUR OTHER CASES */}
      <CasesCarousel />

      {/* 05 — WHO WE HELP */}
      <WhoWeHelp />

      {/* 06 — SHOWREEL / VIDEO REEL (near-black) */}
      <VideoReel />

      {/* 07 — QUOTE */}
      <section className="bg-dark-bg px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto max-w-[1100px]">
          <p className="ref-quote">
            Furthermore, we create dynamic and interactive features that inform as much as they
            entertain and impress, serving as an excellent foundation for a convention showcase or
            investor presentation.
          </p>
        </div>
      </section>

      {/* 08 — APPROACH */}
      <section
        id="approach"
        className="bg-dark-bg border-dark-border border-t px-6 py-24 text-white md:px-12 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="ref-title-2">Our Approach To Medical And Scientific Animation</h2>
          </div>
          <div className="text-dark-text-secondary space-y-6 text-[1.6rem] leading-relaxed font-light">
            <p>
              We have a team of specialists who understand human anatomy and can create realistic
              cardiology medical animation.
            </p>
            <p>
              When you request our 3D cardiology animation services, we start with discussing your
              vision for the cardiology animation project. We then explain everything you need to
              know, regardless of your experience with 3D heart animation videos.
            </p>
            <p>
              We collaborate as a strategic resource partner to support your marketing efforts and
              education &amp; training materials, build integrated media solutions and supply you
              with the creative assets needed.
            </p>
          </div>
        </div>
      </section>

      {/* 09 — DEVELOPMENT STEPS */}
      <DevelopmentSteps />

      {/* 10 — AWARDS */}
      <Awards />

      {/* 11 — TESTIMONIALS */}
      {children}

      {/* 12 — BLOG / ARTICLES */}
      <ArticlesGrid />

      {/* 13 — FREE CONSULTATION CTA */}
      <FreeConsultation />
    </>
  );
}
