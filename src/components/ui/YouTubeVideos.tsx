'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Youtube } from 'lucide-react';
import { toYouTubeEmbedUrl } from '@/lib/media';

interface VideoItem {
  id: string;
  url: string;
  caption: string;
}

const AUTO_ADVANCE_MS = 6000;

export function YouTubeVideos() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [groupIdx, setGroupIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/media-links?type=youtube', { cache: 'no-store' });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const normalized: VideoItem[] = [];
          for (const d of json.data as { id: string; url: string; caption: string }[]) {
            const url = toYouTubeEmbedUrl(d.url);
            if (url) normalized.push({ id: d.id, url, caption: d.caption });
          }
          if (normalized.length > 0) setVideos(normalized);
        }
      } catch {
        // keep empty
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

  const totalGroups = Math.max(1, Math.ceil(videos.length / perView));
  const safeIdx = groupIdx >= totalGroups ? 0 : groupIdx;

  const goTo = useCallback(
    (idx: number) => setGroupIdx(((idx % totalGroups) + totalGroups) % totalGroups),
    [totalGroups]
  );

  useEffect(() => {
    if (paused || videos.length === 0) return;
    const t = setInterval(() => goTo(safeIdx + 1), AUTO_ADVANCE_MS);
    return () => clearInterval(t);
  }, [paused, videos.length, safeIdx, goTo]);

  const visible = videos.slice(safeIdx * perView, safeIdx * perView + perView);
  const hasNav = videos.length > perView;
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

  if (!loaded || videos.length === 0) return null;

  return (
    <section
      id="youtube-videos"
      className="border-dark-border bg-dark-bg relative overflow-hidden border-t px-6 py-20 text-white md:px-12 md:py-24"
      aria-labelledby="youtube-title"
    >
      <div className="pointer-events-none absolute top-[12%] left-[-15%] h-96 w-96 rounded-full bg-[#FF0000]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="block font-mono text-[11px] font-bold tracking-[0.3em] text-[#FF0000] uppercase">
              SHORT &amp; SHARP
            </span>
            <h2 id="youtube-title" className="ref-title-2 mt-3">
              YouTube Shorts
            </h2>
          </div>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-widest text-[#FF0000] uppercase hover:underline"
          >
            <Youtube className="h-4 w-4" /> Visit Channel
          </a>
        </div>

        <div
          className="w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
              {visible.map((video, i) => (
                <div
                  key={video.id || `video-${safeIdx * perView + i}`}
                  className="bg-dark-panel border-dark-border group relative flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl transition-colors hover:border-[#FF0000]/40"
                >
                  <div className="relative aspect-[9/16] w-full">
                    <iframe
                      src={video.url}
                      className="absolute inset-0 h-full w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      title={video.caption}
                    />
                    <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#FF0000] px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest text-white uppercase shadow-lg">
                      <Youtube className="h-3 w-3" /> Short
                    </span>
                  </div>
                  <div className="border-dark-border/40 border-t px-4 py-2.5">
                    <span className="block truncate font-mono text-[11px] font-bold tracking-widest text-[#FF0000] uppercase">
                      {video.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {hasNav && (
              <>
                <button
                  onClick={() => goTo(safeIdx - 1)}
                  aria-label="Previous shorts"
                  className="bg-dark-panel border-dark-border absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/60 shadow-lg transition-colors hover:text-white max-md:left-2 md:-left-5"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => goTo(safeIdx + 1)}
                  aria-label="Next shorts"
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
                      idx === safeIdx ? 'scale-110 bg-[#FF0000]' : 'bg-dark-border'
                    }`}
                    aria-label={`Go to shorts ${idx + 1}`}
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
