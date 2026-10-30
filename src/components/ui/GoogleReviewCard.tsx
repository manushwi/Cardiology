import React from 'react';
import Image from 'next/image';
import { Star, ExternalLink } from 'lucide-react';
import { GoogleGIcon } from './GoogleGIcon';
import { getGoogleBusinessUrl } from '@/lib/google-links';
import type { GoogleReview } from '@/data/googleReviews';

/** Google flags reviews posted in the last two weeks as "New". */
const NEW_REVIEW_WINDOW_DAYS = 14;

function isRecentlyPosted(publishedAt?: string): boolean {
  if (!publishedAt) return false;
  const published = new Date(publishedAt);
  if (Number.isNaN(published.getTime())) return false;
  const days = (Date.now() - published.getTime()) / 86400000;
  return days >= 0 && days <= NEW_REVIEW_WINDOW_DAYS;
}

export function GoogleReviewCard({ review }: { review: GoogleReview }) {
  const businessUrl = getGoogleBusinessUrl();
  const showNewBadge = isRecentlyPosted(review.publishedAt);

  return (
    <article className="bg-dark-panel border-dark-border relative flex h-full flex-col rounded-2xl border p-6">
      <span className="absolute top-5 right-5 opacity-70">
        <GoogleGIcon className="h-4 w-4" />
      </span>

      <div className="flex items-center gap-3 pr-6">
        {review.avatarUrl ? (
          <Image
            src={review.avatarUrl}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
            <GoogleGIcon className="h-5 w-5" />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{review.authorName}</p>
          {review.authorReviewCount !== undefined && (
            <p className="text-dark-text-secondary/60 truncate font-mono text-[10px] tracking-wider uppercase">
              {review.authorReviewCount} {review.authorReviewCount === 1 ? 'review' : 'reviews'}
            </p>
          )}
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
        <span className="text-dark-text-secondary/60 text-xs">{review.date}</span>
        {showNewBadge && (
          <span className="bg-accent/15 text-accent rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.15em] uppercase">
            New
          </span>
        )}
      </div>

      <p className="text-dark-text-secondary mt-3 text-sm leading-relaxed font-light">
        {review.text}
      </p>

      {review.ownerResponse && (
        <div className="border-dark-border/60 mt-4 border-l-2 pl-3">
          <p className="text-[11px] font-medium text-white">Response from Dr. Saurabh Biswas</p>
          <p className="text-dark-text-secondary/70 mt-1 text-[12px] leading-relaxed font-light">
            {review.ownerResponse}
          </p>
        </div>
      )}

      <div className="border-dark-border/40 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <p className="text-dark-text-secondary/40 font-mono text-[10px] tracking-wider uppercase">
          Posted on Google
        </p>
        {businessUrl && (
          <a
            href={businessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-widest uppercase hover:underline"
          >
            View on Google
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}
