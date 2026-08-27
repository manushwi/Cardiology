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
      className="py-24 md:py-32 px-6 md:px-12 bg-dark-bg text-white border-t border-dark-border relative overflow-hidden" 
      aria-labelledby="cta-heading"
    >
      
      {/* Red ambient radial glow backdrop (Screenshot match) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-red/[0.1] blur-[140px] pointer-events-none" />

      {/* Styled Grid lines */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#B42318_1px,transparent_1px),linear-gradient(to_bottom,#B42318_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto relative z-10 flex flex-col items-center text-center space-y-8">
        
        {/* Large Underlined Display Heading */}
        <h2 
          id="cta-heading" 
          className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-widest text-white uppercase relative inline-block border-b border-white pb-3 leading-none"
        >
          Book Your Appointment
        </h2>

        {/* Supporting copy */}
        <p className="text-xs text-dark-text-secondary font-body leading-relaxed font-light max-w-lg mx-auto">
          Secure your slot with Dr. Saurabh Biswas. Booking takes less than 2 minutes. Receive confirmation via SMS/WhatsApp with automatic local timezone safety.
        </p>

        {/* Primary Pill Button */}
        <div className="pt-4">
          <button
            onClick={onOpenBooking}
            className="px-10 py-4 text-[10px] font-mono tracking-[0.25em] font-bold uppercase rounded-full bg-accent-red text-white hover:bg-accent-red-hover transition-all duration-200 shadow-[0_0_25px_rgba(180,35,24,0.35)] cursor-pointer"
          >
            BOOK APPOINTMENT
          </button>
        </div>

      </div>
    </section>
  );
}
