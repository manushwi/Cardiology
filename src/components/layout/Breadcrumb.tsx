'use client';

import React from 'react';

export function Breadcrumb() {
  return (
    <div className="bg-dark-bg border-y border-dark-border py-4 px-6 md:px-12 select-none">
      <div className="max-w-[1400px] mx-auto flex items-center">
        <span className="text-[9px] font-mono tracking-[0.25em] text-dark-text-secondary uppercase">
          Home — <span className="text-white">Cardiology Care</span>
        </span>
      </div>
    </div>
  );
}
