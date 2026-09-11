'use client';

import React from 'react';
import { useBooking } from '@/components/layout/PublicLayout';

interface ProcedureCTAProps {
  title: string;
}

export function ProcedureCTA({ title }: ProcedureCTAProps) {
  const openBooking = useBooking();

  return (
    <section className="bg-dark-bg relative overflow-hidden px-6 py-20 text-white md:px-12 md:py-28">
      <div className="bg-accent/[0.06] pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Ready to Discuss <span className="text-accent">{title}?</span>
        </h2>
        <p className="text-dark-text-secondary mt-5 text-base leading-relaxed font-light md:text-lg">
          Book a consultation to explore whether this intervention is right for you. Dr. Saurabh
          Biswas will walk you through every step with clarity and empathy.
        </p>
        <button
          onClick={() => openBooking(`Requesting details for ${title}`)}
          className="bg-accent hover:bg-accent-hover mt-10 cursor-pointer rounded-full px-10 py-4 font-mono text-[12px] font-bold tracking-[0.25em] text-white uppercase shadow-[0_0_30px_rgba(46,111,158,0.35)] transition-all duration-200"
        >
          Book a Consultation
        </button>
      </div>
    </section>
  );
}
