'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const partners = [
  { name: 'Apollo Hospitals', type: 'Clinical Partner' },
  { name: 'Fortis Heart Care', type: 'Clinical Partner' },
  { name: 'Star Health Ins.', type: 'Insurance Network' },
  { name: 'HDFC Ergo', type: 'Insurance Network' },
  { name: 'Niva Bupa Health', type: 'Insurance Network' },
  { name: 'ICICI Lombard', type: 'Insurance Network' },
  { name: 'Care Insurance', type: 'Insurance Network' },
  { name: 'Woodland Clinic', type: 'Clinical Partner' },
];

export function PartnerLogos() {
  return (
    <section
      id="affiliations"
      className="bg-dark-bg border-dark-border relative border-t px-6 py-24 text-white md:px-12"
      aria-labelledby="affiliations-title"
    >
      <div className="mx-auto max-w-[1400px] space-y-12">
        {/* Header eyebrow */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              11 / AFFILIATIONS & COVERAGE
            </span>
            <h2
              id="affiliations-title"
              className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase md:text-4xl"
            >
              Insurance & Hospital Affiliations
            </h2>
          </div>
        </div>

        {/* Bordered grid of logo tiles (Screenshot match: thin grid borders) */}
        <div className="border-dark-border bg-dark-panel grid grid-cols-2 overflow-hidden rounded-lg border md:grid-cols-4">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="border-dark-border group hover:bg-dark-bg/60 flex min-h-[130px] flex-col items-center justify-center border p-8 text-center transition-colors"
            >
              <ShieldCheck className="text-accent/20 group-hover:text-accent mb-3 h-5 w-5 transition-colors" />
              <span className="text-dark-text-secondary font-mono text-xs font-bold tracking-widest uppercase transition-colors group-hover:text-white">
                {partner.name}
              </span>
              <span className="text-dark-text-secondary/40 mt-1 font-mono text-[12px] tracking-widest uppercase">
                {partner.type}
              </span>
            </div>
          ))}
        </div>

        {/* All affiliations action link */}
        <div className="flex justify-end pt-2">
          <Link
            href="/#contact"
            className="text-accent inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
          >
            All affiliations <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
