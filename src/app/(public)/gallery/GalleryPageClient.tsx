'use client';

import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { GalleryImage } from '@/types';

interface GalleryPageClientProps {
  images: GalleryImage[];
}

// Deterministic pseudo-random height per image so masonry columns feel organic
function getHeight(index: number): string {
  const heights = ['h-[280px]', 'h-[340px]', 'h-[220px]', 'h-[300px]', 'h-[260px]', 'h-[320px]'];
  return heights[index % heights.length] ?? 'h-[280px]';
}

export function GalleryPageClient({ images }: GalleryPageClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
  const next = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex]);

  return (
    <section className="bg-dark-bg min-h-screen px-6 pt-24 pb-24 text-white md:px-12 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-accent block font-mono text-[9px] font-bold tracking-[0.3em] uppercase">
            Showcase
          </span>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight uppercase md:text-5xl">
            Gallery
          </h1>
          <p className="text-dark-text-secondary mx-auto mt-4 max-w-2xl text-sm font-light">
            A visual journey through our cardiology practice — procedures, clinic and care.
          </p>
        </div>

        {/* Masonry grid */}
        {images.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-dark-text-secondary">No images yet. Please check back soon.</p>
          </div>
        ) : (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
            {images.map((image, idx) => (
              <button
                key={image.id}
                onClick={() => setLightboxIndex(idx)}
                className="group border-dark-border mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border text-left"
              >
                <div className={`relative w-full ${getHeight(idx)}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.image_url}
                    alt={image.title || 'Gallery image'}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4 text-white" />
                  </div>
                  {(image.title || image.description) && (
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {image.title && (
                        <h3 className="font-display text-sm font-semibold text-white">
                          {image.title}
                        </h3>
                      )}
                      {image.description && (
                        <p className="mt-0.5 line-clamp-2 text-xs font-light text-white/80">
                          {image.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && images[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-8"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[lightboxIndex].image_url}
              alt={images[lightboxIndex].title || 'Gallery image'}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            {(images[lightboxIndex].title || images[lightboxIndex].description) && (
              <figcaption className="mt-4 text-center">
                {images[lightboxIndex].title && (
                  <h3 className="font-display text-lg font-semibold text-white">
                    {images[lightboxIndex].title}
                  </h3>
                )}
                {images[lightboxIndex].description && (
                  <p className="text-dark-text-secondary mt-1 text-sm font-light">
                    {images[lightboxIndex].description}
                  </p>
                )}
                <span className="text-dark-text-muted mt-2 block font-mono text-xs">
                  {lightboxIndex + 1} / {images.length}
                </span>
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
}
