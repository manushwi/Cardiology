'use client';

import React from 'react';
import { Award, ShieldCheck, GraduationCap, Building2 } from 'lucide-react';
import { siteData } from '@/data/siteData';

const iconMap = [ShieldCheck, GraduationCap, Award, Building2];

export function CredentialsStrip() {
  return (
    <section 
      id="credentials" 
      className="py-24 md:py-32 px-6 md:px-12 bg-dark-bg text-white border-t border-dark-border relative overflow-hidden" 
      aria-labelledby="credentials-title"
    >
      {/* Background ambient red glow */}
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 rounded-full bg-accent-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
            10 / CLINICAL CREDENTIALS
          </span>
          <h2 id="credentials-title" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none uppercase">
            Credentials & Recognitions
          </h2>
          <p className="text-xs text-dark-text-secondary font-body leading-relaxed font-light">
            Board certifications, advanced fellowships, and clinical privileges validating over 15 years of cardiology practice.
          </p>
        </div>

        {/* Credentials Grid (Screenshot match: vignette/glow backdrops) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.credentials.map((cred, idx) => {
            const Icon = iconMap[idx] || Award;
            
            return (
              <div
                key={idx}
                className="bg-dark-panel border border-dark-border p-8 rounded-xl flex flex-col items-center text-center justify-between group hover:border-accent-red/30 transition-all duration-300 relative overflow-hidden shadow-2xl h-[280px]"
              >
                {/* Radial Glow Vignette (Screenshot Match) */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(180,35,24,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0" />
                
                {/* Badge Icon Frame */}
                <div className="w-14 h-14 rounded-full bg-dark-bg border border-dark-border flex items-center justify-center text-accent-red mb-4 group-hover:scale-105 group-hover:border-accent-red/40 transition-all relative z-10">
                  <Icon className="w-6 h-6" />
                </div>
                
                {/* Content */}
                <div className="space-y-2 relative z-10 flex-grow flex flex-col justify-center">
                  <span className="block text-base font-display font-bold text-white uppercase group-hover:text-accent-red transition-colors">
                    {cred.value}
                  </span>
                  
                  <span className="block text-[11px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                    {cred.label}
                  </span>
                  
                  {cred.sublabel && (
                    <span className="block text-[9px] font-mono text-dark-text-secondary/50 uppercase tracking-widest leading-relaxed pt-1.5 border-t border-dark-border/40">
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
