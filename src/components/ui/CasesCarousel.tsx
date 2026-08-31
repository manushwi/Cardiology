'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/ScrollAnimated';

interface CaseCardItem {
  title: string;
  subtitle?: string;
  image: string;
  href?: string;
}

const cases: CaseCardItem[] = [
  {
    title: 'Basilard BioTech Celletto',
    subtitle:
      'A revolution in the engineering of cell-based therapies in Cell and Gene Therapy (CGT)',
    image: '/assets/cardiac_tissue_bokeh.jpg',
  },
  {
    title: 'Coronary Stent Deployment',
    subtitle: 'MOA animation demonstrating drug-eluting stent deployment in a coronary artery',
    image: '/assets/image (1).webp',
  },
  {
    title: 'Cardiac Electrophysiology',
    subtitle:
      'Interactive visualization of the cardiac conduction system and arrhythmia mechanisms',
    image: '/assets/image (4).webp',
  },
  {
    title: 'Neurologis MoA for Ever Pharma',
    subtitle: 'MOA animation for Cerebrolysin® Neurological drug.',
    image: '/assets/insights_into_veterinary.webp',
  },
  {
    title: 'Heart Failure Pathophysiology',
    subtitle: 'Animation showing pathophysiology of systolic and diastolic heart failure',
    image: '/assets/image (2).webp',
  },
  {
    title: 'Fluosphera',
    subtitle: 'Fluosphera is a non-animal systemic alternative for drug discovery.',
    image: '/assets/neuromodulation.webp',
  },
  {
    title: 'NewBiologix',
    subtitle: 'Demonstrating the approach of rAAVs production',
    image: '/assets/newbiologix.webp',
  },
];

export function CasesCarousel() {
  return (
    <section className="bg-dark-bg py-24 text-white md:py-32" aria-labelledby="cases-heading">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal variant="slide-up" className="w-full md:w-1/2">
          <h2 id="cases-heading" className="ref-title-2">
            Our other cases
          </h2>
        </Reveal>
      </div>

      <div className="scrollbar-hide mt-10 overflow-x-auto">
        <div className="flex w-max gap-[85px] px-6 md:px-12">
          {cases.map((c) => (
            <Reveal key={c.title} variant="slide-up" className="w-[436px] flex-shrink-0">
              <article className="group">
                <div className="bg-dark-panel border-dark-border mb-10 overflow-hidden border">
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.image}
                      alt={c.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="mb-10">
                  <h3 className="font-display mb-4 text-3xl leading-[1.2] tracking-wide text-white uppercase">
                    {c.title}
                  </h3>
                  {c.subtitle && (
                    <p className="text-dark-text-secondary max-w-[38ch] text-sm leading-relaxed font-light">
                      {c.subtitle}
                    </p>
                  )}
                </div>
                <a className="ref-link" href="#contact">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
