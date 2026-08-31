'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ArrowRight, Quote } from 'lucide-react';

export interface TestimonialItem {
  quote: string;
  patientName: string;
  condition: string;
  stars: number;
  consentNote?: string;
  reviewId?: string;
}

export function TestimonialSlider({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeTestimonial = testimonials[activeIdx] || testimonials[0];

  if (!activeTestimonial) return null;

  return (
    <div className="space-y-8">
      {/* Testimonial slider block */}
      <div className="bg-dark-panel border-dark-border group relative w-full space-y-8 rounded-2xl border p-8 shadow-2xl md:p-16">
        {/* Star rating row (Screenshot match: gold / red stars) */}
        <div className="text-accent-red flex items-center justify-center gap-1.5">
          {[...Array(activeTestimonial.stars)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>

        {/* Large centered italic blockquote */}
        <div className="relative mx-auto max-w-2xl">
          <Quote className="text-dark-border pointer-events-none absolute -top-8 -left-4 z-0 h-10 w-10" />
          <blockquote className="font-display relative z-10 text-sm leading-relaxed font-light text-white italic md:text-base">
            &quot;{activeTestimonial.quote}&quot;
          </blockquote>
        </div>

        {/* Attribution & Consent Details */}
        <div className="border-dark-border/40 mx-auto max-w-xs space-y-1.5 border-t pt-4">
          <span className="font-display block text-xs font-extrabold tracking-wider text-white uppercase">
            {activeTestimonial.patientName}
          </span>
          <span className="text-accent-red block font-mono text-[9px] font-bold tracking-widest uppercase">
            {activeTestimonial.condition}
          </span>
          {activeTestimonial.consentNote && (
            <span className="text-dark-text-secondary/40 block pt-1 font-mono text-[8px] tracking-widest uppercase italic">
              {activeTestimonial.consentNote}
            </span>
          )}
        </div>

        {/* Cycle trigger dots */}
        <div className="flex justify-center gap-1.5">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 w-1.5 cursor-pointer rounded-full transition-all ${
                idx === activeIdx ? 'bg-accent-red scale-110' : 'bg-dark-border'
              }`}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="border-dark-border/40 flex w-full items-center justify-between border-t pt-6">
        <p className="text-dark-text-secondary/40 max-w-xs text-left font-mono text-[9px] tracking-widest uppercase">
          * Individual diagnostic outcomes and vascular regression rates vary.
        </p>

        <Link
          href="/#review"
          className="text-accent-red inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest uppercase hover:underline"
        >
          Share your experience <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
