'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { GalleryImage } from '@/types';

// Intentional bento collage for 6 images on a 4-col x 3-row grid:
//   [ A 2x2 hero ] [ B ] [ C ]
//   [ A           ] [ D ] [ E ]
//   [ F (full-width banner)      ]
const TILE_CONFIG = [
  { col: 'col-span-2', row: 'row-span-2', aspect: '' },
  { col: 'col-span-1', row: 'row-span-1', aspect: '' },
  { col: 'col-span-1', row: 'row-span-1', aspect: '' },
  { col: 'col-span-1', row: 'row-span-1', aspect: '' },
  { col: 'col-span-1', row: 'row-span-1', aspect: '' },
  { col: 'col-span-2 md:col-span-4', row: 'row-span-1', aspect: 'aspect-[21/6] md:aspect-auto' },
];

export function GalleryPreview() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/gallery', { cache: 'no-store' });
        const json = await res.json();
        if (json.success) {
          const sorted = [...(json.data as GalleryImage[])].sort((a, b) => {
            if (a.featured && !b.featured) return -1;
            if (!a.featured && b.featured) return 1;
            return 0;
          });
          setImages(sorted.slice(0, 6));
        }
      } catch {
        // fall through
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <section
        className="bg-dark-bg border-dark-border border-t px-6 py-24 text-white md:px-12 md:py-32"
        aria-busy="true"
        aria-label="Loading gallery"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
                Showcase
              </span>
              <h2 className="ref-title-2 mt-3">Our Gallery</h2>
            </div>
            <Link href="/gallery" className="ref-link inline-flex items-center gap-2">
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            className="grid auto-rows-[150px] grid-cols-2 gap-4 md:grid-cols-4 lg:auto-rows-[180px]"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const config = TILE_CONFIG[i % TILE_CONFIG.length]!;
              return (
                <div
                  key={i}
                  className={`border-dark-border relative overflow-hidden rounded-2xl border ${config.col} ${config.row} ${config.aspect}`}
                >
                  <div className="bg-dark-panel animate-skeleton absolute inset-0" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery-heading"
      className="bg-dark-bg border-dark-border border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              Showcase
            </span>
            <h2 id="gallery-title" className="ref-title-2 mt-3">
              Our Gallery
            </h2>
          </div>
          <Link href="/gallery" className="ref-link inline-flex items-center gap-2">
            View Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid auto-rows-[150px] grid-cols-2 gap-4 md:grid-cols-4 lg:auto-rows-[180px]">
          {images.map((image, idx) => {
            const config = TILE_CONFIG[idx % TILE_CONFIG.length]!;
            return (
              <Link
                key={image.id}
                href="/gallery"
                className={`group border-dark-border bg-dark-panel relative overflow-hidden rounded-2xl border shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] transition-shadow duration-300 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] ${config.col} ${config.row}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.image_url}
                  alt={image.title || 'Gallery image'}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 ${config.aspect}`}
                />
                {/* Hover wash + persistent bottom gradient on larger tiles */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 transition-opacity duration-400 md:opacity-0 md:group-hover:opacity-100" />
                <div className="absolute inset-0 transition-shadow duration-300 group-hover:shadow-[inset_0_-64px_48px_-24px_rgba(0,0,0,0.55)]" />
                {(image.title || image.description) && (
                  <div className="absolute inset-x-0 bottom-0 translate-y-0 p-4 opacity-100 transition-all duration-400 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {image.title && (
                      <h3 className="font-display text-sm font-semibold text-white drop-shadow">
                        {image.title}
                      </h3>
                    )}
                    {image.description && (
                      <p className="mt-0.5 line-clamp-2 text-xs font-light text-white/70">
                        {image.description}
                      </p>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
