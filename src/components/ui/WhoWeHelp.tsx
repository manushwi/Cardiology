'use client';

import React from 'react';
import {
  HeartPulse,
  Activity,
  Gauge,
  Zap,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from '@/components/animation/ScrollAnimated';

const careAreas: {
  no: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    no: '01',
    title: 'Heart Health & Prevention',
    desc: 'Stay ahead of heart disease with regular screenings, risk assessment, and preventive care.',
    icon: HeartPulse,
  },
  {
    no: '02',
    title: 'Chest Pain & Breathlessness',
    desc: 'Get the right evaluation for unexplained chest discomfort, shortness of breath, or fatigue.',
    icon: Activity,
  },
  {
    no: '03',
    title: 'Blood Pressure & Cholesterol',
    desc: 'Personalized management to keep hypertension and cholesterol under control.',
    icon: Gauge,
  },
  {
    no: '04',
    title: 'Heart Rhythm Problems',
    desc: 'Diagnosis and treatment for palpitations, irregular heartbeat, dizziness, and arrhythmias.',
    icon: Zap,
  },
  {
    no: '05',
    title: 'Coronary & Structural Heart Conditions',
    desc: 'Expert care for coronary artery disease, valve disorders, cardiomyopathy, and related conditions.',
    icon: Stethoscope,
  },
  {
    no: '06',
    title: 'Post-Procedure & Long-Term Care',
    desc: 'Comprehensive follow-up and cardiac care to support recovery and long-term heart health.',
    icon: ShieldCheck,
  },
];

export function WhoWeHelp() {
  return (
    <section className="bg-dark-bg py-24 text-white md:py-32" aria-labelledby="who-help-heading">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="max-w-3xl">
          <Reveal variant="slide-up">
            <p className="text-accent mb-4 font-mono text-[12px] tracking-[0.25em] uppercase">
              Scope of Care
            </p>
            <h2 id="who-help-heading" className="ref-title-2">
              Who we help?
            </h2>
          </Reveal>
          <Reveal variant="slide-up" delay={0.1}>
            <p className="text-dark-text-secondary mt-6 max-w-2xl text-sm leading-relaxed font-light md:text-base">
              Specialized heart care for every stage of your journey — from prevention and timely
              diagnosis to advanced intervention and long-term recovery.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {careAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.no} variant="slide-up" delay={0.05 * idx}>
                <div className="group hover:border-accent/50 bg-dark-panel border-dark-border relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="border-accent/20 bg-dark-bg text-accent flex h-12 w-12 items-center justify-center rounded-xl border">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-white/20">
                      {area.no}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white md:text-lg">{area.title}</h3>
                  <p className="text-dark-text-secondary mt-2 text-sm leading-relaxed font-light">
                    {area.desc}
                  </p>
                  <span className="text-accent mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold tracking-widest uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
