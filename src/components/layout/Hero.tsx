'use client';
import { IMAGES } from '@/lib/imagekit';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Video, Phone, MonitorPlay, MessageCircle, ChevronDown, Calendar } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const appointmentModes = [
  { icon: Video, label: 'In-Person', tagline: 'At clinic' },
  { icon: Phone, label: 'Telephone', tagline: 'Direct call' },
  { icon: MonitorPlay, label: 'Video Call', tagline: 'Secure online' },
  { icon: MessageCircle, label: 'WhatsApp', tagline: 'Instant chat' },
];

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      className="bg-dark-bg relative flex min-h-[100vh] flex-col overflow-hidden text-white"
      aria-labelledby="hero-heading"
    >
      {/* Background image: landing.png */}
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <img
          src={IMAGES.landing}
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-[70%_center]"
        />
        {/* Gradient overlays for text legibility — darker on the left for content */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/70 to-[#0A0A0A]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
        {/* Ambient blue glows */}
        <div className="bg-accent/[0.1] absolute top-[10%] left-[-10%] h-[640px] w-[640px] rounded-full blur-[150px]" />
        <div className="bg-accent/[0.06] absolute right-[5%] bottom-[20%] h-[420px] w-[420px] rounded-full blur-[130px]" />
      </div>

      {/* Subtle ECG waveform across the top */}
      <div className="pointer-events-none absolute top-0 right-0 left-0 z-[1] opacity-25">
        <svg
          viewBox="0 0 1400 90"
          preserveAspectRatio="none"
          className="h-16 w-full sm:h-24"
          aria-hidden
        >
          <path
            d="M0,45 H320 L335,45 L350,20 L365,70 L380,30 L395,45 H560 L575,45 L588,25 L600,75 L612,40 L625,45 H820 L835,45 L848,30 L860,65 L872,40 L885,45 H1080 L1095,45 L1108,25 L1120,70 L1132,42 L1145,45 H1400"
            fill="none"
            stroke="url(#ecgGrad)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2e6f9e" stopOpacity="0" />
              <stop offset="50%" stopColor="#4da6e8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2e6f9e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Spacing to clear fixed header */}
      <div className="h-24 md:h-28" />

      {/* Center content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 md:px-12">
        <div className="max-w-2xl">
          {/* Breadcrumbs */}
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            aria-label="Breadcrumb"
            className="text-dark-text-secondary mb-8 flex items-center gap-2 font-mono text-[12px] tracking-[0.25em] uppercase"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Main
            </Link>
            <span>/</span>
            <span className="text-accent">Cardiology</span>
          </motion.nav>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-accent mb-6 flex items-center gap-3 font-mono text-[12px] font-semibold tracking-[0.35em] uppercase"
          >
            <span className="bg-accent/20 h-px w-8" />
            Private Cardiology Practice
          </motion.p>

          {/* Display Title */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]"
          >
            Redefining Cardiac
            <br />
            <span className="text-accent">Care</span> With
            <br />
            Precision
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-dark-text-secondary mt-7 max-w-lg text-sm leading-relaxed font-light md:text-base"
          >
            Comprehensive heart care, one patient at a time. Advanced interventional cardiology with
            a patient-first approach — restoring quality of life through precise diagnostics and
            compassionate treatment.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <button
              onClick={onOpenBooking}
              className="bg-accent hover:bg-accent-hover inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 font-mono text-[12px] font-bold tracking-widest text-white uppercase shadow-[0_0_25px_rgba(46,111,158,0.4)] transition-all duration-200"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </button>

            <a
              href="#video-reel"
              className="group hover:text-accent flex items-center justify-center gap-2.5 py-2 font-mono text-[12px] font-bold tracking-widest text-white transition-colors"
            >
              <span className="border-dark-border group-hover:border-accent bg-dark-panel flex h-8 w-8 items-center justify-center rounded-full border transition-colors">
                <Video className="ml-0.5 h-3 w-3" />
              </span>
              Welcome Video
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom: Premium Appointment bar + scroll cue */}
      <div className="relative z-10 mt-14">
        <div className="mx-auto w-full max-w-[1400px] px-6 pb-8 md:px-12">
          <div className="border-dark-border bg-dark-bg/55 flex flex-col gap-2 rounded-2xl border border-white/10 p-2.5 backdrop-blur-xl sm:flex-row sm:items-stretch sm:rounded-full">
            {appointmentModes.map((mode, i) => (
              <button
                key={mode.label}
                onClick={onOpenBooking}
                className="group hover:bg-accent/15 flex flex-1 cursor-pointer items-center gap-3 rounded-full px-5 py-3 text-left transition-colors duration-200"
              >
                <span className="border-accent/30 text-accent group-hover:bg-accent group-hover:text-dark-bg flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border transition-colors duration-200">
                  <mode.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-white uppercase">
                    {mode.label}
                  </span>
                  <span className="text-dark-text-secondary block text-[11px] font-light tracking-wide">
                    {mode.tagline}
                  </span>
                </span>
              </button>
            ))}

            {/* Divider + primary trigger */}
            <div className="hidden items-center px-2 sm:flex">
              <div className="h-10 w-px border-l border-white/10" />
            </div>
            <button
              onClick={onOpenBooking}
              className="bg-accent hover:bg-accent-hover flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[12px] font-bold tracking-widest text-white uppercase transition-colors"
            >
              Book Now
            </button>
          </div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-dark-text-secondary mt-6 flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase"
          >
            <ChevronDown className="text-accent h-4 w-4 animate-bounce" />
            <span>Scroll to explore</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
