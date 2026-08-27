'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function ArticlesGrid() {
  return (
    <section 
      id="articles" 
      className="py-24 md:py-32 px-6 md:px-12 bg-dark-bg text-white border-t border-dark-border relative" 
      aria-labelledby="articles-title"
    >
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Header eyebrow */}
        <div className="space-y-3">
          <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
            13 / PATIENT RESOURCES
          </span>
          <h2 id="articles-title" className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-none uppercase">
            Our Articles & Notes
          </h2>
        </div>

        {/* Card Row Grid (Screenshot match: cards with image right or top) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteData.articles.map((item) => (
            <div
              key={item.num}
              className="bg-dark-panel border border-dark-border rounded-xl overflow-hidden flex flex-col justify-between group hover:border-accent-red/35 transition-all duration-300 shadow-2xl"
            >
              {/* Aspect Ratio containing Image card */}
              <div className="aspect-[16/10] overflow-hidden relative border-b border-dark-border">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Category tag */}
                <span className="absolute top-4 left-4 bg-dark-bg/90 border border-dark-border px-2.5 py-1 rounded text-[8px] font-mono tracking-wider font-bold text-white uppercase">
                  {item.category}
                </span>
              </div>

              {/* Card content */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[9px] font-mono text-dark-text-secondary">
                    <span>{item.date.toUpperCase()}</span>
                    <span>{item.readTime.toUpperCase()}</span>
                  </div>

                  <h3 className="text-sm font-display font-bold text-white uppercase group-hover:text-accent-red transition-colors duration-200">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs text-dark-text-secondary leading-relaxed font-light line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-dark-border/60 flex items-center">
                  <Link
                    href="/#articles"
                    className="inline-flex items-center gap-1.5 text-[9px] font-mono tracking-wider font-bold text-accent-red hover:underline uppercase"
                  >
                    Read more <ArrowRight className="w-3.5 h-3.5" />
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
            className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest font-bold text-accent-red hover:underline uppercase"
          >
            All articles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
