import React from 'react';
import { getPublishedReviews } from '@/lib/supabase/queries';
import { ReviewCard } from './ReviewCard';
import { GoogleCTACard } from './GoogleCTACard';
import { ReviewForm } from './ReviewForm';
import { GoogleReviewCard } from './GoogleReviewCard';
import { GoogleRatingBadge } from './GoogleRatingBadge';
import { googleReviews } from '@/data/googleReviews';

const MAX_REVIEWS = 12;

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="text-dark-text-secondary/50 font-mono text-[10px] font-bold tracking-[0.3em] whitespace-nowrap uppercase">
        {children}
      </span>
      <span className="bg-dark-border h-px flex-1" />
    </div>
  );
}

export default async function Testimonials() {
  const reviews = (await getPublishedReviews()).slice(0, MAX_REVIEWS);
  const hasGoogleReviews = googleReviews.length > 0;

  // Keep the row full regardless of how many Google reviews are listed.
  const googleGridClass =
    googleReviews.length <= 2
      ? 'md:grid-cols-2'
      : googleReviews.length === 3
        ? 'md:grid-cols-2 lg:grid-cols-3'
        : 'md:grid-cols-2 xl:grid-cols-4';

  return (
    <section
      id="testimonials"
      className="bg-dark-bg border-dark-border relative overflow-hidden border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="testimonials-title"
    >
      {/* Background ambient glow */}
      <div className="bg-accent/3 pointer-events-none absolute bottom-[10%] left-[-15%] h-96 w-96 rounded-full blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-accent block font-mono text-[11px] font-bold tracking-[0.3em] uppercase">
              PATIENT STORIES
            </span>
            <h2 id="testimonials-title" className="ref-title-2 mt-3">
              Testimonials
            </h2>
          </div>
          <GoogleRatingBadge />
        </div>

        {/* Reviews copied from the Google Business Profile */}
        {hasGoogleReviews && (
          <div className="mb-16">
            <SubHeading>From Google</SubHeading>
            <div className={`grid gap-6 ${googleGridClass}`}>
              {googleReviews.map((review) => (
                <GoogleReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        )}

        {/* Reviews published on this website */}
        {reviews.length > 0 && (
          <div className={hasGoogleReviews ? 'mb-4' : undefined}>
            {hasGoogleReviews && <SubHeading>Posted on this website</SubHeading>}
            <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={{
                    id: review.id,
                    patientName: review.patient_name,
                    quote: review.quote,
                    rating: review.rating,
                    condition: review.condition,
                    createdAt: review.created_at,
                  }}
                />
              ))}
              <GoogleCTACard />
            </div>
          </div>
        )}

        {/* Patient review submission */}
        <div id="review" className="mx-auto mt-16 w-full max-w-3xl scroll-mt-28">
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}
