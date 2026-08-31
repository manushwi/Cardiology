'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      className="bg-dark-bg relative flex min-h-[100vh] flex-col justify-between overflow-hidden py-16 text-white"
      aria-labelledby="hero-heading"
    >
      {/* Background Video with Overlays */}
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-30"
          poster="/assets/cardiac_tissue_bokeh.jpg"
        >
          <source src="/assets/video%20(2).mp4" type="video/mp4" />
        </video>

        {/* Screenshot match dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/40 via-[#0A0A0A]/60 to-[#0A0A0A]" />

        {/* Ambient red glows */}
        <div className="bg-accent-red/[0.08] absolute top-[15%] left-[5%] h-[600px] w-[600px] rounded-full blur-[140px]" />
        <div className="bg-accent-red/[0.05] absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full blur-[120px]" />
      </div>

      {/* Spacing alignment helper */}
      <div className="h-10" />

      {/* Center content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1400px] flex-col items-center justify-center space-y-8 px-6 text-center md:px-12">
        {/* Breadcrumbs (reference-style) */}
        <motion.nav
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          aria-label="Breadcrumb"
          className="text-dark-text-secondary flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase"
        >
          <Link href="/" className="hover:text-accent-red transition-colors">
            Main
          </Link>
          <span>/</span>
          <span className="text-white">Cardiology</span>
        </motion.nav>

        {/* Title Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-dark-text-secondary text-lg italic md:text-xl"
        >
          Interventional cardiology &amp; clinical animation services
        </motion.p>

        {/* Display Title */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="ref-display-hero"
        >
          Cardiology
          <br />
          Cases
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-display text-dark-text-secondary max-w-xl text-sm font-light tracking-wide italic md:text-lg"
        >
          Comprehensive heart care, one patient at a time.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex w-full flex-col items-center justify-center gap-6 pt-4 sm:flex-row"
        >
          {/* Solid Red Pill Button */}
          <button
            onClick={onOpenBooking}
            className="bg-accent-red hover:bg-accent-red-hover w-full cursor-pointer rounded-full px-8 py-3 font-mono text-[10px] font-bold tracking-widest text-white uppercase shadow-[0_0_20px_rgba(180,35,24,0.3)] transition-all duration-200 sm:w-auto"
          >
            BOOK APPOINTMENT
          </button>

          {/* Text link with circular play icon */}
          <a
            href="#video-reel"
            className="group hover:text-accent-red flex items-center justify-center gap-2.5 py-2 font-mono text-[10px] font-bold tracking-widest text-white transition-colors"
          >
            <span className="border-dark-border group-hover:border-accent-red bg-dark-panel flex h-8 w-8 items-center justify-center rounded-full border transition-colors">
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            </span>
            WATCH DR. BISWAS'S WELCOME VIDEO
          </a>
        </motion.div>
      </div>

      {/* Bottom bar & scroll cue */}
      <div className="text-dark-text-secondary relative z-10 mx-auto flex w-full max-w-[1400px] items-end justify-between px-6 md:px-12">
        {/* Scroll Cue (Bottom Left) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-4 flex items-center gap-2 font-mono text-[9px] tracking-widest uppercase"
        >
          <ChevronDown className="text-accent-red h-4 w-4 animate-bounce" />
          <span>Scroll to explore</span>
        </motion.div>

        {/* Empty placeholder for alignment */}
        <div className="w-10" />
      </div>
    </section>
  );
}
