'use client';

import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Stethoscope } from 'lucide-react';
import { siteData } from '@/data/siteData';

interface ServicesGridProps {
  onOpenBooking: (reason?: string) => void;
}

export function ServicesGrid({ onOpenBooking }: ServicesGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = 320; // card size + gaps
      const scrollOffset = direction === 'left' ? -cardWidth : cardWidth;
      scrollRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white px-6 py-24 text-[#111111] md:px-12 md:py-32"
      aria-labelledby="services-title"
    >
      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Header with scroll arrows */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              04 / CLINICAL PRACTICE
            </span>
            <h2
              id="services-title"
              className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
            >
              Conditions We Treat
            </h2>
            <p className="font-body text-xs leading-relaxed font-light text-[#666666]">
              We deliver state-of-the-art diagnostic imaging and interventional therapies matching
              strict clinical guidelines.
            </p>
          </div>

          {/* Scroll Controls (Circular Arrows) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="hover:border-accent hover:bg-accent/5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] transition-all focus:outline-none"
              aria-label="Scroll left"
            >
              <ArrowLeft className="h-4 w-4 text-[#111111]" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="hover:border-accent hover:bg-accent/5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] transition-all focus:outline-none"
              aria-label="Scroll right"
            >
              <ArrowRight className="h-4 w-4 text-[#111111]" />
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {siteData.services.map((service) => (
            <div
              key={service.id}
              className="group hover:border-accent/35 flex w-[290px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] transition-all duration-300 sm:w-[320px]"
            >
              {/* Aspect Ratio containing Image card */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E5E5E5]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-750 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Category tag */}
                <span className="absolute top-4 left-4 rounded border border-[#E5E5E5] bg-white/90 px-2.5 py-1 font-mono text-[12px] font-bold tracking-wider text-[#111111] uppercase">
                  {service.category}
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-grow flex-col justify-between space-y-4 p-6">
                <div className="space-y-1.5">
                  <h3 className="font-display group-hover:text-accent text-sm font-bold text-[#111111] uppercase transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-xs leading-relaxed font-light text-[#666666]">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center border-t border-[#E5E5E5]/60 pt-4">
                  <button
                    onClick={() => onOpenBooking(`Requesting details for ${service.title}`)}
                    className="text-accent inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-bold tracking-wider hover:underline focus:outline-none"
                  >
                    LEARN MORE <ArrowRight className="ml-1 h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
