'use client';

import React, { useEffect, useState } from 'react';

const FALLBACK_IMAGE = '/assets/dr_biswas_video_thumb.jpg';

interface DoctorImageResponse {
  success: boolean;
  data?: { profile_image?: string | null } | null;
}

export function VideoReel() {
  const [doctorImage, setDoctorImage] = useState<string>(FALLBACK_IMAGE);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/doctor-profile')
      .then((res) => res.json())
      .then((json: DoctorImageResponse) => {
        if (cancelled) return;
        if (json.success && json.data?.profile_image) {
          setDoctorImage(json.data.profile_image);
        }
      })
      .catch(() => {
        /* keep fallback */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="video-reel"
      className="bg-dark-bg relative overflow-hidden px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="video-title"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Doctor Portrait */}
        <div className="border-dark-border group bg-dark-panel relative overflow-hidden rounded-2xl border shadow-2xl lg:col-span-7">
          <div className="relative aspect-video w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={doctorImage}
              alt="Dr. Saurabh Biswas"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent" />
            <div className="bg-dark-bg/80 border-dark-border absolute bottom-4 left-4 rounded-lg border px-3 py-1.5 font-mono text-[12px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
              MEET DR. BISWAS
            </div>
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
