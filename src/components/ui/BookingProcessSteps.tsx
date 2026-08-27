'use client';

import React from 'react';
import { CalendarRange, ClipboardList, CheckSquare, Stethoscope, Heart, Eye } from 'lucide-react';
import { siteData } from '@/data/siteData';

const stepIcons = [CalendarRange, Eye, ClipboardList, CheckSquare, Stethoscope, Heart];

export function BookingProcessSteps() {
  return (
    <section 
      className="py-24 md:py-32 px-6 md:px-12 bg-white text-[#111111] border-t border-[#E5E5E5] relative" 
      aria-labelledby="booking-steps-title"
    >
      <div className="max-w-[1400px] mx-auto">
        
        {/* Eyebrow and Header */}
        <div className="max-w-2xl mb-20 space-y-3">
          <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
            09 / APPOINTMENT WORKFLOW
          </span>
          <h2 id="booking-steps-title" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none uppercase">
            How Booking Works
          </h2>
          <p className="text-xs text-[#666666] font-body leading-relaxed font-light">
            Review the automated slots configuration to secure your consultation time smoothly.
          </p>
        </div>

        {/* Numbered Cards Connected by Dashed Line */}
        <div className="relative">
          {/* Connecting dashed line - Visible on Desktop only */}
          <div className="absolute top-[34px] left-12 right-12 h-[1px] border-t border-dashed border-accent-blue/20 hidden lg:block z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {siteData.bookingSteps.map((step, idx) => {
              const Icon = stepIcons[idx] || Stethoscope;
              
              return (
                <div key={step.number} className="flex flex-col items-center text-center group">
                  
                  {/* Circular Line Icon (Screenshot match: cool blue color) */}
                  <div className="w-[70px] h-[70px] rounded-full border border-accent-blue flex items-center justify-center bg-white group-hover:scale-105 group-hover:bg-[#2E6F9E]/5 transition-all duration-300 relative z-10 shadow-sm">
                    <Icon className="w-6 h-6 text-accent-blue" />
                    {/* Index label floating */}
                    <span className="absolute -top-1 -right-1 bg-accent-blue text-white w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-mono font-bold border border-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="mt-6 space-y-2">
                    <h3 className="text-xs font-mono tracking-widest font-extrabold text-[#111111] uppercase">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-[#666666] leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
