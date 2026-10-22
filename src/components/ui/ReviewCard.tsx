import React from 'react';
import { Star } from 'lucide-react';

export interface ReviewCardData {
  id: string;
  patientName: string;
  quote: string;
  rating: number;
  condition: string | null;
  createdAt: string;
}

const AVATAR_COLORS = [
  'bg-[#c5221f]',
  'bg-[#f9ab00]',
  'bg-[#188038]',
  'bg-[#1967d2]',
  'bg-[#9334e6]',
];

function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const color = AVATAR_COLORS[hash % AVATAR_COLORS.length];
  return color ?? 'bg-[#1967d2]';
}

function relativeTime(iso: string): string {
  const then = new Date(iso);
  if (Number.isNaN(then.getTime())) return '';
  const seconds = Math.round((then.getTime() - Date.now()) / 1000);
  const intervals: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, unitSeconds] of intervals) {
    const value = Math.round(seconds / unitSeconds);
    if (Math.abs(value) >= 1) {
      return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(value, unit);
    }
  }
  return 'just now';
}

export function ReviewCard({ review }: { review: ReviewCardData }) {
  const initial = review.patientName.trim().charAt(0).toUpperCase() || '?';

  return (
    <article className="bg-dark-panel border-dark-border mb-6 break-inside-avoid rounded-2xl border p-6">
      <div className="flex items-center gap-3">
        <span
          className={`font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${avatarColor(review.patientName)}`}
        >
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{review.patientName}</p>
          <p className="text-dark-text-secondary truncate font-mono text-[10px] tracking-wider uppercase">
            {review.condition || 'Cardiology Patient'}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${
                n <= review.rating
                  ? 'fill-[#fbbc04] text-[#fbbc04]'
                  : 'text-dark-border fill-transparent'
              }`}
            />
          ))}
        </div>
        <span className="text-dark-text-secondary/60 text-xs">
          {relativeTime(review.createdAt)}
        </span>
      </div>

      <p className="text-dark-text-secondary mt-3 text-sm leading-relaxed font-light">
        {review.quote}
      </p>

      <p className="border-dark-border/40 text-dark-text-secondary/40 mt-4 border-t pt-3 font-mono text-[10px] tracking-wider uppercase">
        Verified patient review · Posted on this website
      </p>
    </article>
  );
}
