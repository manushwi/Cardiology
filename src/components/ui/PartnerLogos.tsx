'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const partners = [
  { name: "Apollo Hospitals", type: "Clinical Partner" },
  { name: "Fortis Heart Care", type: "Clinical Partner" },
  { name: "Star Health Ins.", type: "Insurance Network" },
  { name: "HDFC Ergo", type: "Insurance Network" },
  { name: "Niva Bupa Health", type: "Insurance Network" },
  { name: "ICICI Lombard", type: "Insurance Network" },
  { name: "Care Insurance", type: "Insurance Network" },
  { name: "Woodland Clinic", type: "Clinical Partner" },
];

export function PartnerLogos() {
  return (
    <section 
      id="affiliations" 
      className="py-24 px-6 md:px-12 bg-dark-bg text-white border-t border-dark-border relative" 
      aria-labelledby="affiliations-title"
    >
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Header eyebrow */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
              11 / AFFILIATIONS & COVERAGE
            </span>
            <h2 id="affiliations-title" className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-none uppercase">
              Insurance & Hospital Affiliations
            </h2>
          </div>
        </div>

        {/* Bordered grid of logo tiles (Screenshot match: thin grid borders) */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-dark-border rounded-lg overflow-hidden bg-dark-panel">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="p-8 flex flex-col items-center justify-center text-center border border-dark-border min-h-[130px] group hover:bg-dark-bg/60 transition-colors"
            >
              <ShieldCheck className="w-5 h-5 text-accent-red/20 group-hover:text-accent-red transition-colors mb-3" />
              <span className="text-xs font-mono font-bold tracking-widest text-dark-text-secondary group-hover:text-white uppercase transition-colors">
                {partner.name}
              </span>
              <span className="text-[8px] font-mono text-dark-text-secondary/40 uppercase tracking-widest mt-1">
                {partner.type}
              </span>
            </div>
          ))}
        </div>

        {/* All affiliations action link */}
        <div className="flex justify-end pt-2">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest font-bold text-accent-red hover:underline uppercase"
          >
            All affiliations <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
