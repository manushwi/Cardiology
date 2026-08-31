'use client';

import React from 'react';
import { Reveal } from '@/components/animation/ScrollAnimated';
import { useBooking } from '@/components/layout/PublicLayout';

export function FreeConsultation() {
  const openBooking = useBooking();

  return (
    <section
      className="bg-dark-bg relative overflow-hidden py-28 text-white md:py-40"
      aria-labelledby="cta-heading"
    >
      {/* Ambient glows */}
      <div className="bg-accent-red/[0.06] pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 text-center md:px-12">
        <Reveal variant="slide-up">
          <h2 id="cta-heading" className="ref-display-fluid">
            <span className="text-accent-red block">Free</span>
            <span className="block">Consultation</span>
          </h2>
        </Reveal>

        <Reveal variant="slide-up" delay={0.1}>
          <p className="text-dark-text-secondary mx-auto mt-10 max-w-3xl text-2xl leading-relaxed font-light md:text-3xl">
            To get more specific details about cardiology visualizations and patient education, feel
            free to contact us.
          </p>
          <p className="text-accent-red font-display mt-4 italic">We&apos;ve got you covered!</p>
        </Reveal>

        <Reveal variant="slide-up" delay={0.2}>
          <button
            onClick={() => openBooking()}
            className="bg-accent-red hover:bg-accent-red-hover mt-14 cursor-pointer rounded-full px-10 py-4 font-mono text-[10px] font-bold tracking-[0.25em] text-white uppercase shadow-[0_0_30px_rgba(180,35,24,0.35)] transition-all duration-200"
          >
            Book a call
          </button>
        </Reveal>
      </div>
    </section>
  );
}
