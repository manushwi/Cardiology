'use client';

import React from 'react';
import { HeartHandshake } from 'lucide-react';

export function ApproachSection() {
  return (
    <section 
      id="approach" 
      className="py-24 md:py-32 px-6 md:px-12 bg-white text-[#111111] relative overflow-hidden" 
      aria-labelledby="approach-title"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left: Heading & Paragraphs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
              08 / PRACTICE PHILOSOPHY
            </span>
            <h2 id="approach-title" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none uppercase">
              Our Approach To Patient Care
            </h2>
          </div>

          <div className="space-y-6 text-xs text-[#666666] font-body leading-relaxed font-light max-w-xl">
            <p>
              We believe cardiovascular care must be as technologically advanced as it is deeply empathetic. We reject short 10-minute checkups. Every patient meets directly with Dr. Biswas to discuss artery structure, rhythm reports, and diagnostic options in complete detail.
            </p>
            <p>
              By combining high-resolution scrollytelling animations with personalized pharmacology and catheter therapeutics, we help patients actively participate in their regression therapy.
            </p>
            <p>
              Our diagnostic clinic is fully equipped for immediate electrocardiography, lipid profiling, and valvular motility scans, ensuring rapid turnaround from symptom onset to targeted care.
            </p>
          </div>
        </div>

        {/* Right: Soft Blue Ambient Glow Graphic */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
          {/* Blue ambient radial glow backdrop */}
          <div className="absolute inset-0 glow-blue opacity-40 scale-150 z-0 pointer-events-none" />
          
          {/* Decorative outline wireframe shape resembling a heart/circulatory ring */}
          <div className="w-56 h-56 rounded-full border border-accent-blue/10 flex items-center justify-center relative z-10">
            <div className="w-40 h-40 rounded-full border border-accent-blue/20 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border border-accent-blue/30 flex items-center justify-center">
                <HeartHandshake className="w-8 h-8 text-accent-blue opacity-80" />
              </div>
            </div>
            {/* Ambient dotted guidelines */}
            <div className="absolute inset-0 border border-dashed border-[#2E6F9E]/20 rounded-full scale-105" />
          </div>
        </div>

      </div>
    </section>
  );
}
