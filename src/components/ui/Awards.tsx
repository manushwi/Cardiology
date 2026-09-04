'use client';

import React, { useEffect, useState } from 'react';
import { Reveal } from '@/components/animation/ScrollAnimated';

interface PublicAward {
  id: string;
  title: string;
  description: string;
  image_url: string;
}

export function Awards() {
  const [awards, setAwards] = useState<PublicAward[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/awards', { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success) setAwards(json.data);
      })
      .catch(() => {
        if (active) setAwards([]);
      });
    return () => {
      active = false;
    };
  }, []);

  if (awards === null || awards.length === 0) return null;

  return (
    <section
      className="bg-dark-bg border-dark-border border-t py-24 text-white md:py-32"
      aria-labelledby="awards-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal variant="slide-up">
          <p className="font-mono text-accent text-xs tracking-[0.3em] uppercase">Credentials</p>
          <h2 id="awards-heading" className="ref-title-2 mt-4">
            Awards &amp; certificates
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.id} variant="slide-up" delay={i * 0.08}>
              <article className="group">
                <div className="bg-dark-panel border-dark-border flex aspect-[4/3] items-center justify-center overflow-hidden border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image_url}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-accent text-2xl tracking-wide uppercase">
                    {a.title || 'Certificate'}
                  </h3>
                  {a.description && (
                    <p className="text-dark-text-secondary mt-2 text-base font-light">{a.description}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}