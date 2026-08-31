'use client';

import React from 'react';
import { Trophy } from 'lucide-react';
import { Reveal } from '@/components/animation/ScrollAnimated';

const awards = [
  {
    image: '/assets/muse_creative_awards_2023.webp',
    title: 'Platinum Winner',
    subtitle: 'Video - Medical: iBio',
    text: 'MUSE Creative Awards 2023',
  },
  {
    image: '/assets/muse_creative_awards_2023.webp',
    title: 'Gold Winner',
    subtitle: 'Video - Animation: Alamar Biosciences',
    text: 'MUSE Creative Awards 2023',
  },
  {
    image: '/assets/muse_creative_awards_2023.webp',
    title: 'Silver Winner',
    subtitle: 'Video - Technology/Science: Alamar Biosciences',
    text: 'MUSE Creative Awards 2023',
  },
];

export function Awards() {
  return (
    <section
      className="bg-dark-bg border-dark-border border-t py-24 text-white md:py-32"
      aria-labelledby="awards-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal variant="slide-up">
          <h2 id="awards-heading" className="ref-title-2">
            Our awards
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} variant="slide-up" delay={i * 0.08}>
              <article className="group">
                <div className="bg-dark-panel border-dark-border flex aspect-[4/5] items-center justify-center overflow-hidden border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-accent-red text-2xl tracking-wide uppercase">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-white">{a.subtitle}</p>
                  <p className="text-dark-text-secondary mt-1 text-sm font-light">{a.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade" delay={0.2}>
          <div className="mt-16 flex max-w-2xl items-start gap-4">
            <Trophy className="text-accent-red mt-1 h-5 w-5 flex-shrink-0" />
            <p className="text-dark-text-secondary text-sm leading-relaxed italic">
              A 25th Annual Communicator Award and a Cannes Corporate Media &amp; TV Gold Award were
              also awarded to the studio for 360/VR cardiovascular experiences and investor-ready
              heart morphology visualizations.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
