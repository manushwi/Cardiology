'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { procedures } from '@/data/procedures';
import { ProcedureImage } from '@/components/ui/ProcedureImage';
import { Reveal } from '@/components/animation/ScrollAnimated';

export function AdvancedCardiacInterventions() {
  return (
    <section
      className="bg-dark-bg relative overflow-hidden px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="advanced-cardiac-title"
    >
      <div className="bg-accent/[0.06] pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]" />
      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Header */}
        <Reveal variant="slide-up">
          <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center text-center md:mb-20">
            <span className="text-accent font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              Comprehensive Interventions
            </span>
            <span className="bg-accent/60 mt-6 h-px w-16" aria-hidden="true" />
            <h2
              id="advanced-cardiac-title"
              className="font-display mt-8 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Advanced Heart Care for Complex Cardiac Conditions
            </h2>
            <p className="text-dark-text-secondary mt-6 text-sm leading-relaxed font-light md:text-base">
              From high-risk coronary revascularization to structural heart repair, we offer
              cutting-edge, minimally invasive interventions delivered with surgical precision and a
              deeply personal approach.
            </p>
          </div>
        </Reveal>

        {/* Cards grid */}
        <Reveal variant="slide-up" delay={0.1}>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {procedures
              .filter((procedure) => procedure.featured !== false)
              .map((procedure) => (
                <li key={procedure.slug} className="min-w-0">
                  <Link
                    href={`/procedures/${procedure.slug}`}
                    aria-label={`${procedure.title} — Read more`}
                    className="group bg-dark-panel border-dark-border hover:border-accent/40 focus-visible:ring-accent block h-full rounded-2xl border p-4 shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)] focus-visible:ring-2 focus-visible:outline-none md:p-[18px]"
                  >
                    <ProcedureImage
                      src={procedure.image}
                      alt={procedure.alt}
                      label={procedure.title}
                      className="aspect-[16/11] rounded-[10px]"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="pt-5">
                      <span className="text-accent font-mono text-[12px] font-bold tracking-[0.25em] uppercase">
                        {procedure.eyebrow}
                      </span>
                      <h3 className="font-display group-hover:text-accent mt-2 text-base font-bold tracking-tight text-white uppercase transition-colors duration-200 md:text-lg">
                        {procedure.title}
                      </h3>
                      <p className="text-dark-text-secondary mt-2 line-clamp-2 text-xs leading-relaxed font-light">
                        {procedure.summary}
                      </p>

                      <span className="text-accent mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] font-bold tracking-wider uppercase">
                        Read More
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
