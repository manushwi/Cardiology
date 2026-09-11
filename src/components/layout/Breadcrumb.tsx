'use client';

import React from 'react';

export function Breadcrumb() {
  return (
    <div className="bg-dark-bg border-dark-border border-y px-6 py-4 select-none md:px-12">
      <div className="mx-auto flex max-w-[1400px] items-center">
        <span className="text-dark-text-secondary font-mono text-[11px] tracking-[0.25em] uppercase">
          Home — <span className="text-white">Cardiology Care</span>
        </span>
      </div>
    </div>
  );
}
