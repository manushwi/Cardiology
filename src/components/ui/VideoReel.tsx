'use client';

import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export function VideoReel() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="video-reel"
      className="bg-dark-bg relative overflow-hidden px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="video-title"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Rounded Video Card with centered controls */}
        <div className="border-dark-border group bg-dark-panel relative overflow-hidden rounded-2xl border shadow-2xl lg:col-span-7">
          <div className="relative aspect-video w-full">
            {isPlaying ? (
              /* Simulated active video embed */
              <div className="absolute inset-0 flex items-center justify-center bg-[#000000] p-6 text-center">
                <div className="space-y-4">
                  <span className="text-accent block font-mono text-[12px] font-bold tracking-[0.25em] uppercase">
                    CLINICAL REEL PLAYBACK
                  </span>
                  <p className="text-dark-text-secondary max-w-xs text-xs font-light">
                    Dr. Saurabh Biswas's clinical welcome and diagnostic guidelines session is
                    currently streaming.
                  </p>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="border-dark-border hover:border-accent bg-dark-bg inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[11px] font-bold tracking-widest text-white uppercase"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> REPLAY WELCOME VIDEO
                  </button>
                </div>
              </div>
            ) : (
              /* Video Thumbnail */
              <>
                <img
                  src="/assets/dr_biswas_video_thumb.jpg"
                  alt="Dr. Biswas analyzing heart models in clinical study room"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#000000]/40 transition-all duration-300 group-hover:bg-[#000000]/30" />

                {/* Centered Play Button */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="bg-accent hover:bg-accent-hover absolute inset-0 z-10 m-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 hover:scale-105 focus:outline-none"
                  aria-label="Play welcome video"
                >
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </button>

                {/* Simulated YouTube link (Bottom Left of thumbnail) */}
                <div className="bg-dark-bg/80 border-dark-border absolute bottom-4 left-4 rounded-lg border px-3 py-1.5 font-mono text-[12px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                  MEET DR. BISWAS
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Paragraph Copy */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4">
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              06 / DIGITAL CLINIC WELCOME
            </span>
            <h2
              id="video-title"
              className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase md:text-4xl"
            >
              Meet Dr. Biswas
            </h2>
            <p className="text-dark-text-secondary font-body text-xs leading-relaxed font-light">
              This showreel presents Dr. Biswas's welcome briefs, detailing how our interventional
              therapies operate. We believe in visual clarity — helping patients understand their
              coronary blockages and pacing options directly builds trust and reduces treatment
              anxiety.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setIsPlaying(true)}
              className="hover:text-accent inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-white uppercase transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" /> REPLAY WELCOME REEL
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
