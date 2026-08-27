'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section 
      className="relative min-h-[100vh] flex flex-col justify-between overflow-hidden bg-dark-bg text-white py-16" 
      aria-labelledby="hero-heading"
    >
      
      {/* Background Video with Overlays */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
          poster="/assets/cardiac_tissue_bokeh.jpg"
        >
          <source src="/assets/video%20(2).mp4" type="video/mp4" />
        </video>
        
        {/* Screenshot match dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/40 via-[#0A0A0A]/60 to-[#0A0A0A]" />
        
        {/* Ambient red glows */}
        <div className="absolute top-[15%] left-[5%] w-[600px] h-[600px] rounded-full bg-accent-red/[0.08] blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-accent-red/[0.05] blur-[120px]" />
      </div>

      {/* Spacing alignment helper */}
      <div className="h-10" />

      {/* Center content */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex flex-col items-center justify-center text-center my-auto space-y-8">
        
        {/* Title Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-mono tracking-[0.4em] text-accent-red uppercase font-semibold"
        >
          DR. SAURABH BISWAS
        </motion.div>

        {/* Display Title */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl font-display text-[2.5rem] md:text-[4rem] lg:text-[5.5rem] font-black tracking-widest leading-[1.05] text-white uppercase"
        >
          ADVANCED CARDIOLOGY CARE
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-display italic text-sm md:text-lg text-dark-text-secondary max-w-xl font-light tracking-wide"
        >
          "Comprehensive heart care, one patient at a time."
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 w-full"
        >
          {/* Solid Red Pill Button */}
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-3 text-[10px] font-mono tracking-widest font-bold uppercase rounded-full bg-accent-red text-white hover:bg-accent-red-hover transition-all duration-200 shadow-[0_0_20px_rgba(180,35,24,0.3)] cursor-pointer"
          >
            BOOK APPOINTMENT
          </button>

          {/* Text link with circular play icon */}
          <a
            href="#video-reel"
            className="group flex items-center justify-center gap-2.5 text-white hover:text-accent-red text-[10px] font-mono tracking-widest font-bold transition-colors py-2"
          >
            <span className="w-8 h-8 rounded-full border border-dark-border group-hover:border-accent-red flex items-center justify-center transition-colors bg-dark-panel">
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </span>
            WATCH DR. BISWAS'S WELCOME VIDEO
          </a>
        </motion.div>

      </div>

      {/* Bottom bar & scroll cue */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex items-end justify-between text-dark-text-secondary">
        
        {/* Scroll Cue (Bottom Left) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center gap-2 text-[9px] font-mono tracking-widest uppercase mb-4"
        >
          <ChevronDown className="w-4 h-4 text-accent-red animate-bounce" />
          <span>Scroll to explore</span>
        </motion.div>

        {/* Empty placeholder for alignment */}
        <div className="w-10" />
      </div>

    </section>
  );
}
