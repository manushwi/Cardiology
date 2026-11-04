'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const POSTER_IMAGE = '/assets/bissu-portrait-thumb.jpg';

export function VideoReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const playVideo = () => {
      video.muted = true;
      video.play().catch(() => {
        /* autoplay can be blocked until user interaction */
      });
    };
    const pauseVideo = () => video.pause();

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      end: 'bottom 20%',
      onToggle: (self) => {
        if (self.isActive) playVideo();
        else pauseVideo();
      },
    });

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2) {
      playVideo();
    }

    return () => {
      trigger.kill();
      video.pause();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="video-reel"
      className="bg-dark-bg relative overflow-hidden px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="video-title"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Welcome Video */}
        <div className="flex justify-center lg:col-span-5">
          <div className="border-dark-border group bg-dark-panel relative w-full max-w-[360px] overflow-hidden rounded-2xl border shadow-2xl">
            <div className="relative aspect-[9/16] w-full">
              <video
                ref={videoRef}
                src="/assets/bissu-portrait.mp4"
                poster={POSTER_IMAGE}
                muted
                playsInline
                loop
                controls
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label="Dr. Saurabh Biswas welcome video"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent" />
              <div className="bg-dark-bg/80 border-dark-border absolute top-4 left-4 rounded-lg border px-3 py-1.5 font-mono text-[12px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                MEET DR. BISWAS
              </div>
            </div>
          </div>
        </div>

        {/* Right: Paragraph Copy */}
        <div className="space-y-6 lg:col-span-7">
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
              Dr. Saurabh Biswas is a consultant interventional cardiologist. Our clinic practices
              visual clarity — helping patients understand their coronary blockages and pacing
              options directly builds trust and reduces treatment anxiety.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
