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
      className="py-24 md:py-32 px-6 md:px-12 bg-white text-[#111111] relative overflow-hidden" 
      aria-labelledby="services-title"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header with scroll arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-3 max-w-xl">
            <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
              04 / CLINICAL PRACTICE
            </span>
            <h2 id="services-title" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none uppercase">
              Conditions We Treat
            </h2>
            <p className="text-xs text-[#666666] font-body leading-relaxed font-light">
              We deliver state-of-the-art diagnostic imaging and interventional therapies matching strict clinical guidelines.
            </p>
          </div>

          {/* Scroll Controls (Circular Arrows) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-[#E5E5E5] hover:border-accent-red flex items-center justify-center hover:bg-accent-red/5 transition-all cursor-pointer focus:outline-none"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4 text-[#111111]" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-[#E5E5E5] hover:border-accent-red flex items-center justify-center hover:bg-accent-red/5 transition-all cursor-pointer focus:outline-none"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4 text-[#111111]" />
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {siteData.services.map((service) => (
            <div
              key={service.id}
              className="w-[290px] sm:w-[320px] shrink-0 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl overflow-hidden flex flex-col justify-between group hover:border-accent-red/35 transition-all duration-300 snap-start"
            >
              {/* Aspect Ratio containing Image card */}
              <div className="aspect-[16/10] overflow-hidden relative border-b border-[#E5E5E5]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Category tag */}
                <span className="absolute top-4 left-4 bg-white/90 border border-[#E5E5E5] px-2.5 py-1 rounded text-[8px] font-mono tracking-wider font-bold text-[#111111] uppercase">
                  {service.category}
                </span>
              </div>

              {/* Card content */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-display font-bold text-[#111111] uppercase group-hover:text-accent-red transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5]/60 flex items-center">
                  <button
                    onClick={() => onOpenBooking(`Requesting details for ${service.title}`)}
                    className="inline-flex items-center gap-1 text-[9px] font-mono tracking-wider font-bold text-accent-red hover:underline focus:outline-none cursor-pointer"
                  >
                    LEARN MORE <ArrowRight className="w-3 h-3 ml-1" />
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
