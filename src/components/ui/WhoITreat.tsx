'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function WhoITreat() {
  return (
    <section 
      id="who-i-treat" 
      className="py-24 md:py-32 px-6 md:px-12 bg-white text-[#111111] border-t border-[#E5E5E5] relative" 
      aria-labelledby="who-i-treat-title"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left: Dark decorative medical illustration */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-2xl border border-dark-border group bg-dark-bg">
          <div className="aspect-[3/4] w-full relative">
            <img
              src="/assets/who_i_treat_visual.jpg"
              alt="Coronary Artery Bypass Pathways CABG schematic model"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
            />
            {/* Soft vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Right: Copy paragraph & Tag Cloud */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
              05 / PATIENT OUTCOMES & SPECIALTIES
            </span>
            <h2 id="who-i-treat-title" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none uppercase">
              Who I Treat & Help
            </h2>
            <p className="text-xs text-[#666666] font-body leading-relaxed font-light max-w-xl">
              Dr. Saurabh Biswas manages a diverse scope of patient profiles. From athletes requiring preventive performance risk analysis, to patients recovering from major cardiac procedures requiring structured pacemaker synchronization and lipid-regression therapeutics.
            </p>
            <p className="text-xs text-[#666666] font-body leading-relaxed font-light max-w-xl">
              Each clinical strategy is individualized, dedicating standard 45-60 minute consult sessions to map artery flow paths, review conduction rates, and structure long-term medical plans.
            </p>
          </div>

          {/* Tag Cloud */}
          <div className="space-y-3">
            <h3 className="text-[9px] font-mono tracking-widest font-bold text-[#111111] uppercase">
              CLINICAL SYMPTOM & CONDITION CLOUD
            </h3>
            <div className="flex flex-wrap gap-2.5 max-w-xl">
              {siteData.specialtiesCloud.map((spec, idx) => (
                <Link
                  key={idx}
                  href={spec.anchor}
                  className="px-3.5 py-2 rounded-full border border-[#E5E5E5] hover:border-accent-red hover:bg-accent-red/5 text-[10px] font-mono tracking-wider font-semibold text-[#666666] hover:text-accent-red uppercase transition-all duration-200"
                >
                  {spec.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Load More Link */}
          <div className="pt-4">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest font-bold text-accent-red hover:underline uppercase"
            >
              Load more conditions <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
