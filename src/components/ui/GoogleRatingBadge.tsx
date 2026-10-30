import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { GoogleGIcon } from './GoogleGIcon';
import { googleReviewsMeta, formatRating } from '@/data/googleReviews';
import { getGoogleBusinessUrl } from '@/lib/google-links';

export function GoogleRatingBadge() {
  const { ratingValue, reviewCount } = googleReviewsMeta;
  const businessUrl = getGoogleBusinessUrl();
  const filledStars = Math.round(ratingValue);

  const body = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
        <GoogleGIcon className="h-5 w-5" />
      </span>
      <div className="text-left">
        <p className="flex items-center gap-1.5">
          <span className="font-display text-lg leading-none font-bold text-white">
            {formatRating(ratingValue)}
          </span>
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`h-3 w-3 ${
                  n <= filledStars
                    ? 'fill-[#fbbc04] text-[#fbbc04]'
                    : 'text-dark-border fill-transparent'
                }`}
              />
            ))}
          </span>
        </p>
        <p className="text-dark-text-secondary mt-1 font-mono text-[10px] tracking-wider uppercase">
          {reviewCount} reviews on Google
        </p>
      </div>
    </>
  );

  const className =
    'bg-dark-panel border-dark-border inline-flex items-center gap-3 rounded-2xl border px-4 py-3';

  if (!businessUrl) {
    return (
      <div
        className={className}
        aria-label={`${ratingValue} out of 5 from ${reviewCount} Google reviews`}
      >
        {body}
      </div>
    );
  }

  return (
    <a
      href={businessUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:border-accent/60 transition-colors`}
      aria-label={`${ratingValue} out of 5 from ${reviewCount} Google reviews`}
    >
      {body}
      <ExternalLink className="text-dark-text-secondary/60 h-3.5 w-3.5 shrink-0" />
    </a>
  );
}
