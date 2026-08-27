'use client';

import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export function VideoReel() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section 
      id="video-reel" 
      className="py-24 md:py-32 px-6 md:px-12 bg-dark-bg text-white relative overflow-hidden" 
      aria-labelledby="video-title"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left: Rounded Video Card with centered controls */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden shadow-2xl border border-dark-border group bg-dark-panel">
          <div className="aspect-video w-full relative">
            
            {isPlaying ? (
              /* Simulated active video embed */
              <div className="absolute inset-0 bg-[#000000] flex items-center justify-center p-6 text-center">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-accent-red font-bold uppercase block">
                    CLINICAL REEL PLAYBACK
                  </span>
                  <p className="text-xs text-dark-text-secondary max-w-xs font-light">
                    Dr. Saurabh Biswas's clinical welcome and diagnostic guidelines session is currently streaming.
                  </p>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="inline-flex items-center gap-1.5 text-[9px] font-mono tracking-widest font-bold text-white uppercase border border-dark-border hover:border-accent-red px-4 py-2 rounded-full cursor-pointer bg-dark-bg"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> REPLAY WELCOME VIDEO
                  </button>
                </div>
              </div>
            ) : (
              /* Video Thumbnail */
              <>
                <img
                  src="/assets/dr_biswas_video_thumb.jpg"
                  alt="Dr. Biswas analyzing heart models in clinical study room"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#000000]/40 group-hover:bg-[#000000]/30 transition-all duration-300" />
                
                {/* Centered Play Button */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-accent-red hover:bg-accent-red-hover flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none z-10"
                  aria-label="Play welcome video"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>

                {/* Simulated YouTube link (Bottom Left of thumbnail) */}
                <div className="absolute bottom-4 left-4 bg-dark-bg/80 backdrop-blur-sm border border-dark-border px-3 py-1.5 rounded-lg text-[8px] font-mono tracking-wider font-bold text-white uppercase">
                  MEET DR. BISWAS
                </div>
              </>
            )}

          </div>
        </div>

        {/* Right: Paragraph Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-[0.3em] text-accent-red font-bold uppercase block">
              06 / DIGITAL CLINIC WELCOME
            </span>
            <h2 id="video-title" className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-none uppercase">
              Meet Dr. Biswas
            </h2>
            <p className="text-xs text-dark-text-secondary font-body leading-relaxed font-light">
              This showreel presents Dr. Biswas's welcome briefs, detailing how our interventional therapies operate. We believe in visual clarity — helping patients understand their coronary blockages and pacing options directly builds trust and reduces treatment anxiety.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setIsPlaying(true)}
              className="inline-flex items-center gap-2 text-[9px] font-mono tracking-widest font-bold text-white uppercase hover:text-accent-red transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> REPLAY WELCOME REEL
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
