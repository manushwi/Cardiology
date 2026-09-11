'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Star, ArrowRight, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export interface TestimonialItem {
  quote: string;
  patientName: string;
  condition: string;
  stars: number;
  consentNote?: string;
  reviewId?: string;
  featured?: boolean;
}

const AUTO_ADVANCE_MS = 5000;
const BASE_PER_VIEW = 3;

export function TestimonialSlider({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [groupIdx, setGroupIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(BASE_PER_VIEW);
  const touchX = useRef<number | null>(null);

  // Show one testimonial per "slide" on small screens, three on md+ so the
  // swipe/dots/auto-advance stay usable on phones and tablets.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setPerView(mq.matches ? BASE_PER_VIEW : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const totalGroups = Math.max(1, Math.ceil(testimonials.length / perView));
  const safeIdx = groupIdx >= totalGroups ? 0 : groupIdx;

  const goTo = useCallback(
    (idx: number) => setGroupIdx(((idx % totalGroups) + totalGroups) % totalGroups),
    [totalGroups]
  );

  useEffect(() => {
    if (paused || testimonials.length === 0) return;
    const t = setInterval(() => goTo(safeIdx + 1), AUTO_ADVANCE_MS);
    return () => clearInterval(t);
  }, [paused, testimonials.length, safeIdx, goTo]);

  if (testimonials.length === 0) return null;

  const visible = testimonials
    .slice(safeIdx * perView, safeIdx * perView + perView)
    .filter((t): t is TestimonialItem => Boolean(t));
  const hasNav = testimonials.length > perView;
  const groupDots = totalGroups > 1;

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) {
      if (dx > 0) goTo(safeIdx - 1);
      else goTo(safeIdx + 1);
    }
  };

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visible.map((t, i) => (
            <div
              key={t.reviewId || `${t.patientName}-${t.condition}`}
              className="bg-dark-panel border-dark-border relative flex w-full flex-col rounded-2xl border p-8 shadow-2xl"
            >
              <div className="text-accent flex items-center justify-center gap-1.5">
                {[...Array(t.stars)].map((_, s) => (
                  <Star key={s} className="h-5 w-5 fill-current" />
                ))}
              </div>

              <div className="relative mx-auto mt-8 w-full max-w-sm">
                <Quote className="text-dark-border pointer-events-none absolute -top-8 -left-4 z-0 h-10 w-10" />
                <blockquote className="font-display relative z-10 text-base leading-relaxed font-light text-white italic">
                  &quot;{t.quote}&quot;
                </blockquote>
              </div>

              <div className="border-dark-border/40 mx-auto mt-8 w-full max-w-xs space-y-1.5 border-t pt-4">
                <span className="font-display block text-sm font-extrabold tracking-wider text-white uppercase">
                  {t.patientName}
                </span>
                <span className="text-accent block font-mono text-[11px] font-bold tracking-widest uppercase">
                  {t.condition}
                </span>
                {t.consentNote && (
                  <span className="text-dark-text-secondary/40 block pt-1 font-mono text-[12px] tracking-widest uppercase italic">
                    {t.consentNote}
                  </span>
                )}
              </div>

              {/* decorative index for the current slide group */}
              <span className="text-dark-border/40 absolute top-5 right-6 font-mono text-[12px] tracking-widest">
                {String(safeIdx * perView + i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>

        {hasNav && (
          <>
            <button
              onClick={() => goTo(safeIdx - 1)}
              aria-label="Previous testimonials"
              className="bg-dark-panel border-dark-border absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/60 shadow-lg transition-colors hover:text-white max-md:left-2 md:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => goTo(safeIdx + 1)}
              aria-label="Next testimonials"
              className="bg-dark-panel border-dark-border absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/60 shadow-lg transition-colors hover:text-white max-md:right-2 md:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {groupDots && (
          <div className="mt-8 flex justify-center gap-1.5">
            {[...Array(totalGroups)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`h-1.5 w-1.5 cursor-pointer rounded-full transition-all ${
                  idx === safeIdx ? 'bg-accent scale-110' : 'bg-dark-border'
                }`}
                aria-label={`Go to testimonials ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom actions */}
      <div className="border-dark-border/40 mt-8 flex w-full flex-wrap items-center justify-between gap-4 border-t pt-6">
        <p className="text-dark-text-secondary/40 max-w-xs text-left font-mono text-[11px] tracking-widest uppercase">
          * Individual diagnostic outcomes and vascular regression rates vary.
        </p>

        <Link
          href="/#review"
          className="text-accent inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
        >
          Share your experience <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
