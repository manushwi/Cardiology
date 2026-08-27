'use client';

import React from 'react';
import { ScrollAnimation } from "@/components/ScrollAnimation";

import { useBooking } from '@/components/layout/PublicLayout';
import { siteData } from '@/data/siteData';

// Section components imports
import { Hero } from '@/components/layout/Hero';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ServicesGrid } from '@/components/ui/ServicesGrid';
import { WhoITreat } from '@/components/ui/WhoITreat';
import { VideoReel } from '@/components/ui/VideoReel';
import { ApproachSection } from '@/components/ui/ApproachSection';
import { BookingProcessSteps } from '@/components/ui/BookingProcessSteps';
import { CredentialsStrip } from '@/components/ui/CredentialsStrip';
import { PartnerLogos } from '@/components/ui/PartnerLogos';
import { Testimonials } from '@/components/ui/Testimonials';
import { ArticlesGrid } from '@/components/ui/ArticlesGrid';
import { BookingCTA } from '@/components/ui/BookingCTA';

export default function HomeClient() {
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
            "@context": "https://schema.org",
            "@type": "Physician",
            "name": siteData.doctor.name,
            "medicalSpecialty": "CardiovascularDisease",
            "telephone": siteData.doctor.phone,
            "email": siteData.doctor.email,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Medical Plaza, Salt Lake, Sector 3",
              "addressLocality": "Kolkata",
              "addressRegion": "West Bengal",
              "postalCode": "700091",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "22.5726",
              "longitude": "88.4358"
            },
            "url": "https://drbiswascardiology.com",
            "logo": "https://drbiswascardiology.com/assets/og-default.webp",
            "priceRange": "$$",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "17:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "09:00",
                "closes": "13:00"
              }
            ]
          })
        }}
      />

      {/* 01 — HERO SECTION (Near-black) */}
      <Hero onOpenBooking={() => handleOpenBookingSafe()} />

      {/* 02 — BREADCRUMB BAR (Near-black) */}
      <Breadcrumb />

      {/* 03 — INTRO PARAGRAPH (White / off-white editorial) */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-[#FAFAFA] text-[#111111] border-b border-[#E5E5E5] relative" aria-labelledby="intro-heading">
        <h2 id="intro-heading" className="sr-only">Clinical Care Philosophy</h2>
        
        <div className="max-w-[750px] mx-auto text-center space-y-8 font-body">
          <p className="font-display italic text-lg md:text-xl text-[#111111] leading-[1.8] font-light">
            "Unlike large diagnostics chains, we limit our appointments to provide 45 to 60 minutes of uninterrupted doctor-patient time. This thorough clinical focus allows us to dissect complex cardiovascular issues and formulate regression roadmaps."
          </p>
          <p className="text-xs text-[#666666] leading-[1.9] font-light font-sans tracking-wide max-w-[65ch] mx-auto">
            Dr. Saurabh Biswas combines cutting-edge catheter therapeutics with personalized lipid control protocols to restore cardiac performance and protect your long-term wellness.
          </p>
        </div>
      </section>

      {/* 04 — HEART SCROLL ANATOMY EXPERIENCE (Near-black) */}
      <section className="relative">
         <ScrollAnimation
        totalFrames={25}
        imageFolderPath="/assets/scroll-animation"
        accentColor="#FF5733"
      >
        {/* Any content below the scroll animation goes here */}
        <section className="py-20 px-6">
          <h2>More Content Below</h2>
        </section>
      </ScrollAnimation>
      </section>

      {/* 05 — SERVICES GRID (White) */}
      <ServicesGrid onOpenBooking={handleOpenBookingSafe} />

      {/* 06 — WHO I TREAT (White split cloud) */}
      <WhoITreat />

      {/* 07 — VIDEO REEL SECTION (Near-black) */}
      <VideoReel />

      {/* 08 — CENTERED ITALIC QUOTE (White section) */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#FAFAFA] border-y border-[#E5E5E5] text-[#111111] text-center">
        <div className="max-w-[800px] mx-auto">
          <p className="font-display italic text-base md:text-lg leading-[1.9] text-[#111111] font-light">
            "Furthermore, we utilize digital visualizations and anatomical scrollytelling to ensure that every patient is fully educated and participates directly in their coronary regression and vascular care plans."
          </p>
        </div>
      </section>

      {/* 09 — APPROACH SECTION (White with blue glow) */}
      <ApproachSection />

      {/* 10 — NUMBERED PROCESS STEPS (White with blue icons) */}
      <BookingProcessSteps />

      {/* 11 — CREDENTIALS & AWARDS STRIP (Near-black) */}
      <CredentialsStrip />

      {/* 12 — PARTNER LOGOS GRID (Near-black) */}
      <PartnerLogos />

      {/* 13 — PATIENT TESTIMONIALS (Near-black) */}
      <Testimonials />

      {/* 14 — PATIENT RESOURCES ARTICLES (Near-black) */}
      <ArticlesGrid />

      {/* 15 — BIG CTA BOOKING CTA (Near-black with red glow) */}
      <BookingCTA onOpenBooking={() => handleOpenBookingSafe()} />
    </>
  );
}