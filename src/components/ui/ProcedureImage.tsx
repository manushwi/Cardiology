'use client';

import React, { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProcedureImageProps {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
}

export function ProcedureImage({ src, alt, label, className, imgClassName }: ProcedureImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <div className="bg-dark-panel flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="border-accent/25 bg-dark-bg flex h-12 w-12 items-center justify-center rounded-full border">
            <HeartPulse className="text-accent h-6 w-6" />
          </span>
          <span className="font-display text-sm font-bold tracking-wide text-white uppercase">
            {label}
          </span>
          <span className="text-dark-text-secondary font-mono text-[11px] tracking-widest uppercase">
            Image coming soon
          </span>
        </div>
      )}
    </div>
  );
}
