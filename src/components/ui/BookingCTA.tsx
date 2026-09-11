'use client';

import React from 'react';
import { Calendar } from 'lucide-react';

interface BookingCTAProps {
  onOpenBooking: () => void;
}

export function BookingCTA({ onOpenBooking }: BookingCTAProps) {
  return (
    <section
      id="appointment"
      className="bg-dark-bg border-dark-border relative overflow-hidden border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="cta-heading"
    >
      {/* Red ambient radial glow backdrop (Screenshot match) */}
      <div className="bg-accent/[0.1] pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]" />

      {/* Styled Grid lines */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#2e6f9e_1px,transparent_1px),linear-gradient(to_bottom,#2e6f9e_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.02]" />

      <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center space-y-8 text-center">
        {/* Large Underlined Display Heading */}
        <h2
          id="cta-heading"
          className="font-display relative inline-block border-b border-white pb-3 text-4xl leading-none font-black tracking-widest text-white uppercase md:text-5xl lg:text-6xl"
        >
          Book Your Appointment
        </h2>

        {/* Supporting copy */}
        <p className="text-dark-text-secondary font-body mx-auto max-w-lg text-xs leading-relaxed font-light">
          Secure your slot with Dr. Saurabh Biswas. Booking takes less than 2 minutes. Receive a
          confirmation by email after the clinic approves your slot.
        </p>

        {/* Primary Pill Button */}
        <div className="pt-4">
          <button
            onClick={onOpenBooking}
            className="bg-accent hover:bg-accent-hover cursor-pointer rounded-full px-10 py-4 font-mono text-[12px] font-bold tracking-[0.25em] text-white uppercase shadow-[0_0_25px_rgba(46,111,158,0.35)] transition-all duration-200"
          >
            BOOK APPOINTMENT
          </button>
        </div>
      </div>
    </section>
  );
}
