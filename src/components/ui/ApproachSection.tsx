'use client';

import React from 'react';
import { HeartHandshake } from 'lucide-react';

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-white px-6 py-24 text-[#111111] md:px-12 md:py-32"
      aria-labelledby="approach-title"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Heading & Paragraphs */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              08 / PRACTICE PHILOSOPHY
            </span>
            <h2
              id="approach-title"
              className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
            >
              Our Approach To Patient Care
            </h2>
          </div>

          <div className="font-body max-w-xl space-y-6 text-xs leading-relaxed font-light text-[#666666]">
            <p>
              We believe cardiovascular care must be as technologically advanced as it is deeply
              empathetic. We reject short 10-minute checkups. Every patient meets directly with Dr.
              Biswas to discuss artery structure, rhythm reports, and diagnostic options in complete
              detail.
            </p>
            <p>
              By combining high-resolution scrollytelling animations with personalized pharmacology
              and catheter therapeutics, we help patients actively participate in their regression
              therapy.
            </p>
            <p>
              Our diagnostic clinic is fully equipped for immediate electrocardiography, lipid
              profiling, and valvular motility scans, ensuring rapid turnaround from symptom onset
              to targeted care.
            </p>
          </div>
        </div>

        {/* Right: Soft Blue Ambient Glow Graphic */}
        <div className="relative flex min-h-[300px] items-center justify-center lg:col-span-5">
          {/* Blue ambient radial glow backdrop */}
          <div className="glow-blue pointer-events-none absolute inset-0 z-0 scale-150 opacity-40" />

          {/* Decorative outline wireframe shape resembling a heart/circulatory ring */}
          <div className="border-accent-blue/10 relative z-10 flex h-56 w-56 items-center justify-center rounded-full border">
            <div className="border-accent-blue/20 flex h-40 w-40 items-center justify-center rounded-full border">
              <div className="border-accent-blue/30 flex h-24 w-24 items-center justify-center rounded-full border">
                <HeartHandshake className="text-accent-blue h-8 w-8 opacity-80" />
              </div>
            </div>
            {/* Ambient dotted guidelines */}
            <div className="absolute inset-0 scale-105 rounded-full border border-dashed border-[#2E6F9E]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
