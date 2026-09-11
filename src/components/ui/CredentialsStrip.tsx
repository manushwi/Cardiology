'use client';

import React from 'react';
import { Award, ShieldCheck, GraduationCap, Building2 } from 'lucide-react';
import { siteData } from '@/data/siteData';

const iconMap = [ShieldCheck, GraduationCap, Award, Building2];

export function CredentialsStrip() {
  return (
    <section
      id="credentials"
      className="bg-dark-bg border-dark-border relative overflow-hidden border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="credentials-title"
    >
      {/* Background ambient red glow */}
      <div className="bg-accent/5 pointer-events-none absolute top-[20%] left-[-10%] h-96 w-96 rounded-full blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-16 max-w-2xl space-y-3">
          <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
            10 / CLINICAL CREDENTIALS
          </span>
          <h2
            id="credentials-title"
            className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
          >
            Credentials & Recognitions
          </h2>
          <p className="text-dark-text-secondary font-body text-xs leading-relaxed font-light">
            Board certifications, advanced fellowships, and clinical privileges validating over 15
            years of cardiology practice.
          </p>
        </div>

        {/* Credentials Grid (Screenshot match: vignette/glow backdrops) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {siteData.credentials.map((cred, idx) => {
            const Icon = iconMap[idx] || Award;

            return (
              <div
                key={idx}
                className="bg-dark-panel border-dark-border group hover:border-accent/30 relative flex h-[280px] flex-col items-center justify-between overflow-hidden rounded-xl border p-8 text-center shadow-2xl transition-all duration-300"
              >
                {/* Radial Glow Vignette (Screenshot Match) */}
                <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(46,111,158,0.06)_0%,transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Badge Icon Frame */}
                <div className="bg-dark-bg border-dark-border text-accent group-hover:border-accent/40 relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-full border transition-all group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-grow flex-col justify-center space-y-2">
                  <span className="font-display group-hover:text-accent block text-base font-bold text-white uppercase transition-colors">
                    {cred.value}
                  </span>

                  <span className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase">
                    {cred.label}
                  </span>

                  {cred.sublabel && (
                    <span className="text-dark-text-secondary/50 border-dark-border/40 block border-t pt-1.5 font-mono text-[11px] leading-relaxed tracking-widest uppercase">
                      {cred.sublabel}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
