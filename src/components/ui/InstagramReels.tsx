'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { toInstagramEmbedUrl } from '@/lib/media';

interface ReelItem {
  id: string;
  url: string;
  caption: string;
}

const FALLBACK_REELS: ReelItem[] = [];

const AUTO_ADVANCE_MS = 5000;

export function InstagramReels() {
  const [reels, setReels] = useState<ReelItem[]>(FALLBACK_REELS);
  const [loaded, setLoaded] = useState(false);
  const [groupIdx, setGroupIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/media-links?type=instagram', { cache: 'no-store' });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const normalized: ReelItem[] = [];
          for (const d of json.data as { id: string; url: string; caption: string }[]) {
            const url = toInstagramEmbedUrl(d.url);
            if (url) normalized.push({ id: d.id, url, caption: d.caption });
          }
          if (normalized.length > 0) setReels(normalized);
        }
      } catch {
        // keep fallback
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setPerView(mq.matches ? 3 : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const totalGroups = Math.max(1, Math.ceil(reels.length / perView));
  const safeIdx = groupIdx >= totalGroups ? 0 : groupIdx;

  const goTo = useCallback(
    (idx: number) => setGroupIdx(((idx % totalGroups) + totalGroups) % totalGroups),
    [totalGroups]
  );

  useEffect(() => {
    if (paused || reels.length === 0) return;
    const t = setInterval(() => goTo(safeIdx + 1), AUTO_ADVANCE_MS);
    return () => clearInterval(t);
  }, [paused, reels.length, safeIdx, goTo]);

  const visible = reels.slice(safeIdx * perView, safeIdx * perView + perView);
  const hasNav = reels.length > perView;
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

  if (!loaded || reels.length === 0) return null;

  return (
    <section
      id="instagram-reels"
      className="border-dark-border bg-dark-bg relative overflow-hidden border-t px-6 py-20 text-white md:px-12 md:py-24"
      aria-labelledby="reels-title"
    >
      <div className="bg-accent/3 pointer-events-none absolute top-[10%] right-[-15%] h-96 w-96 rounded-full blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              FOLLOW OUR JOURNEY
            </span>
            <h2 id="reels-title" className="ref-title-2 mt-3">
              Instagram Reels
            </h2>
          </div>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
          >
            <Instagram className="h-4 w-4" /> @drbiswascardiology
          </a>
        </div>

        <div
          className="w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
              {visible.map((reel, i) => (
                <div
                  key={reel.id || `reel-${safeIdx * perView + i}`}
                  className="bg-dark-panel border-dark-border relative flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl"
                >
                  {/* Card header — Instagram glyph + permalink */}
                  <div className="border-dark-border/40 flex items-center justify-between gap-2 px-4 py-2.5">
                    <span className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]">
                        <Instagram className="h-3.5 w-3.5 text-white" />
                      </span>
                      <span className="text-dark-text-secondary font-mono text-[10px] font-bold tracking-widest uppercase">
                        Reel
                      </span>
                    </span>
                    <a
                      href={reel.url.replace(/\/embed\/?$/, '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-mono text-[10px] font-bold tracking-wider uppercase hover:underline"
                    >
                      View <span aria-hidden="true">&nearr;</span>
                    </a>
                  </div>

                  {/* Video — the embed is scaled up and cropped so Instagram's
                      white header/footer chrome falls outside the dark card. */}
                  <div className="relative aspect-[9/14] w-full overflow-hidden bg-black">
                    <iframe
                      src={reel.url}
                      className="absolute top-[-13%] left-0 h-[142%] w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      title={`Instagram Reel: ${reel.caption}`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>

                  <div className="border-dark-border/40 border-t px-4 py-3">
                    <span className="line-clamp-2 block text-xs font-light text-white/70">
                      {reel.caption || 'Watch on Instagram'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {hasNav && (
              <>
                <button
                  onClick={() => goTo(safeIdx - 1)}
                  aria-label="Previous reels"
                  className="bg-dark-panel border-dark-border absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/60 shadow-lg transition-colors hover:text-white max-md:left-2 md:-left-5"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => goTo(safeIdx + 1)}
                  aria-label="Next reels"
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
                    aria-label={`Go to reels ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
