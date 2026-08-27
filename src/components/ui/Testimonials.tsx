'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ArrowRight, Quote, MessageSquare } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeTestimonial = siteData.testimonials[activeIdx] || {
    quote: "Under Dr. Biswas's care, my health has restored completely.",
    patientName: "A. K. Mukherjee",
    condition: "Post-Angioplasty Patient",
    stars: 5,
    consentNote: "Consent obtained for public display."
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % siteData.testimonials.length);
  };

  return (
    <section 
      id="testimonials" 
      className="py-24 md:py-32 px-6 md:px-12 bg-dark-bg text-white border-t border-dark-border relative overflow-hidden" 
      aria-labelledby="testimonials-title"
    >
      {/* Background ambient red glow */}
      <div className="absolute bottom-[10%] left-[-15%] w-96 h-96 rounded-full bg-accent-red/3 blur-[120px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto relative z-10 flex flex-col items-center text-center space-y-10">
        
        {/* Eyebrow */}
        <div className="space-y-3">
          <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
            12 / PATIENT STORIES
          </span>
          <h2 id="testimonials-title" className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-none uppercase">
            Testimonials
          </h2>
        </div>

        {/* Testimonial slider block */}
        <div className="bg-dark-panel border border-dark-border rounded-2xl p-8 md:p-16 w-full space-y-8 shadow-2xl relative group">
          
          {/* Star rating row (Screenshot match: gold / red stars) */}
          <div className="flex items-center justify-center gap-1.5 text-accent-red">
            {[...Array(activeTestimonial.stars)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>

          {/* Large centered italic blockquote */}
          <div className="relative max-w-2xl mx-auto">
            <Quote className="w-10 h-10 text-dark-border absolute -top-8 -left-4 pointer-events-none z-0" />
            <blockquote className="text-sm md:text-base font-display italic text-white leading-relaxed font-light relative z-10">
              "{activeTestimonial.quote}"
            </blockquote>
          </div>

          {/* Attribution & Consent Details */}
          <div className="space-y-1.5 pt-4 border-t border-dark-border/40 max-w-xs mx-auto">
            <span className="block text-xs font-display font-extrabold text-white uppercase tracking-wider">
              {activeTestimonial.patientName}
            </span>
            <span className="block text-[9px] font-mono text-accent-red uppercase tracking-widest font-bold">
              {activeTestimonial.condition}
            </span>
            <span className="block text-[8px] font-mono text-dark-text-secondary/40 uppercase tracking-widest italic pt-1">
              {activeTestimonial.consentNote}
            </span>
          </div>

          {/* Cycle trigger dots */}
          <div className="flex justify-center gap-1.5">
            {siteData.testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx ? "bg-accent-red scale-110" : "bg-dark-border"
                }`}
                aria-label={`Show testimonial ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Bottom actions */}
        <div className="w-full flex items-center justify-between border-t border-dark-border/40 pt-6">
          <p className="text-[9px] font-mono text-dark-text-secondary/40 uppercase tracking-widest text-left max-w-xs">
            * Individual diagnostic outcomes and vascular regression rates vary.
          </p>
          
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest font-bold text-accent-red hover:underline uppercase"
          >
            All testimonials <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
