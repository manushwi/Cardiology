'use client';

import React from 'react';
import { Reveal } from '@/components/animation/ScrollAnimated';

const steps: { num: string; title: string; description: string }[] = [
  {
    num: '01',
    title: 'Pre-Production',
    description:
      'Briefing, script translation into visuals, storyboard and medical accuracy review with specialists.',
  },
  {
    num: '02',
    title: 'Production',
    description:
      '3D modelling and animation of anatomy, devices and mechanisms by in-house departments.',
  },
  {
    num: '03',
    title: 'Rendering',
    description:
      'High-fidelity output tuned for the destination platform — web, conference or broadcast.',
  },
  {
    num: '04',
    title: 'Post-Production',
    description:
      'Compositing, grading, sound design and final pacing to maximize narrative clarity.',
  },
  {
    num: '05',
    title: 'Technical Consulting',
    description:
      'Clinical accuracy checks by medical experts, plus compliance with scientific standards.',
  },
  {
    num: '06',
    title: 'Revision',
    description:
      'Iterative refinements until the visualization meets your education or marketing goals.',
  },
];

export function DevelopmentSteps() {
  return (
    <section
      className="bg-dark-bg border-dark-border border-t py-24 text-white md:py-32"
      aria-labelledby="steps-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal variant="slide-up">
          <h2 id="steps-heading" className="ref-title-2">
            From Idea To Final Render
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 max-w-[1400px] px-6 md:px-12">
        <div className="bg-dark-border border-dark-border grid gap-px border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.num} variant="fade" delay={i * 0.04}>
              <div className="bg-dark-bg h-full p-8">
                <span className="text-accent-red font-mono text-[10px] font-semibold tracking-[0.3em]">
                  {s.num}
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-wide text-white uppercase">
                  {s.title}
                </h3>
                <p className="text-dark-text-secondary mt-3 text-sm leading-relaxed font-light">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
