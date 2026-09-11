'use client';

import React from 'react';
import { CalendarRange, ClipboardList, CheckSquare, Stethoscope, Heart, Eye } from 'lucide-react';
import { siteData } from '@/data/siteData';

const stepIcons = [CalendarRange, Eye, ClipboardList, CheckSquare, Stethoscope, Heart];

export function BookingProcessSteps() {
  return (
    <section
      className="relative border-t border-[#E5E5E5] bg-white px-6 py-24 text-[#111111] md:px-12 md:py-32"
      aria-labelledby="booking-steps-title"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Eyebrow and Header */}
        <div className="mb-20 max-w-2xl space-y-3">
          <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
            09 / APPOINTMENT WORKFLOW
          </span>
          <h2
            id="booking-steps-title"
            className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
          >
            How Booking Works
          </h2>
          <p className="font-body text-xs leading-relaxed font-light text-[#666666]">
            Review the automated slots configuration to secure your consultation time smoothly.
          </p>
        </div>

        {/* Numbered Cards Connected by Dashed Line */}
        <div className="relative">
          {/* Connecting dashed line - Visible on Desktop only */}
          <div className="border-accent-blue/20 absolute top-[34px] right-12 left-12 z-0 hidden h-[1px] border-t border-dashed lg:block" />

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
            {siteData.bookingSteps.map((step, idx) => {
              const Icon = stepIcons[idx] || Stethoscope;

              return (
                <div key={step.number} className="group flex flex-col items-center text-center">
                  {/* Circular Line Icon (Screenshot match: cool blue color) */}
                  <div className="border-accent-blue relative z-10 flex h-[70px] w-[70px] items-center justify-center rounded-full border bg-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2E6F9E]/5">
                    <Icon className="text-accent-blue h-6 w-6" />
                    {/* Index label floating */}
                    <span className="bg-accent-blue absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white font-mono text-[11px] font-bold text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
                      {step.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed font-light text-[#666666]">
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
