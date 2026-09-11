'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function WhoITreat() {
  return (
    <section
      id="who-i-treat"
      className="relative border-t border-[#E5E5E5] bg-white px-6 py-24 text-[#111111] md:px-12 md:py-32"
      aria-labelledby="who-i-treat-title"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Dark decorative medical illustration */}
        <div className="border-dark-border group bg-dark-bg relative overflow-hidden rounded-2xl border shadow-2xl lg:col-span-5">
          <div className="relative aspect-[3/4] w-full">
            <img
              src="/assets/who_i_treat_visual.jpg"
              alt="Coronary Artery Bypass Pathways CABG schematic model"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
            />
            {/* Soft vignette overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" />
          </div>
        </div>

        {/* Right: Copy paragraph & Tag Cloud */}
        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-4">
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              05 / PATIENT OUTCOMES & SPECIALTIES
            </span>
            <h2
              id="who-i-treat-title"
              className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
            >
              Who I Treat & Help
            </h2>
            <p className="font-body max-w-xl text-xs leading-relaxed font-light text-[#666666]">
              Dr. Saurabh Biswas manages a diverse scope of patient profiles. From athletes
              requiring preventive performance risk analysis, to patients recovering from major
              cardiac procedures requiring structured pacemaker synchronization and lipid-regression
              therapeutics.
            </p>
            <p className="font-body max-w-xl text-xs leading-relaxed font-light text-[#666666]">
              Each clinical strategy is individualized, dedicating standard 45-60 minute consult
              sessions to map artery flow paths, review conduction rates, and structure long-term
              medical plans.
            </p>
          </div>

          {/* Tag Cloud */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] font-bold tracking-widest text-[#111111] uppercase">
              CLINICAL SYMPTOM & CONDITION CLOUD
            </h3>
            <div className="flex max-w-xl flex-wrap gap-2.5">
              {siteData.specialtiesCloud.map((spec, idx) => (
                <Link
                  key={idx}
                  href={spec.anchor}
                  className="hover:border-accent hover:bg-accent/5 hover:text-accent rounded-full border border-[#E5E5E5] px-3.5 py-2 font-mono text-[12px] font-semibold tracking-wider text-[#666666] uppercase transition-all duration-200"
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
              className="text-accent inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
            >
              Load more conditions <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
