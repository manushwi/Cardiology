'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function ArticlesGrid() {
  return (
    <section
      id="articles"
      className="bg-dark-bg border-dark-border relative border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="articles-title"
    >
      <div className="mx-auto max-w-[1400px] space-y-12">
        {/* Header eyebrow */}
        <div className="space-y-3">
          <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
            13 / PATIENT RESOURCES
          </span>
          <h2
            id="articles-title"
            className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase md:text-4xl"
          >
            Our Articles & Notes
          </h2>
        </div>

        {/* Card Row Grid (Screenshot match: cards with image right or top) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteData.articles.map((item) => (
            <div
              key={item.num}
              className="bg-dark-panel border-dark-border group hover:border-accent/35 flex flex-col justify-between overflow-hidden rounded-xl border shadow-2xl transition-all duration-300"
            >
              {/* Aspect Ratio containing Image card */}
              <div className="border-dark-border relative aspect-[16/10] overflow-hidden border-b">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Category tag */}
                <span className="bg-dark-bg/90 border-dark-border absolute top-4 left-4 rounded border px-2.5 py-1 font-mono text-[12px] font-bold tracking-wider text-white uppercase">
                  {item.category}
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-grow flex-col justify-between space-y-4 p-6">
                <div className="space-y-2">
                  <div className="text-dark-text-secondary flex items-center justify-between font-mono text-[11px]">
                    <span>{item.date.toUpperCase()}</span>
                    <span>{item.readTime.toUpperCase()}</span>
                  </div>

                  <h3 className="font-display group-hover:text-accent text-sm font-bold text-white uppercase transition-colors duration-200">
                    {item.title}
                  </h3>

                  <p className="text-dark-text-secondary line-clamp-3 text-xs leading-relaxed font-light">
                    {item.excerpt}
                  </p>
                </div>

                <div className="border-dark-border/60 flex items-center border-t pt-4">
                  <Link
                    href="/#articles"
                    className="text-accent inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider uppercase hover:underline"
                  >
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All articles link */}
        <div className="flex justify-end pt-2">
          <Link
            href="/#articles"
            className="text-accent inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
          >
            All articles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
