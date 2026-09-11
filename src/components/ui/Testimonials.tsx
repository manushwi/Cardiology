import React from 'react';
import { getPublishedReviews } from '@/lib/supabase/queries';
import { TestimonialSlider, type TestimonialItem } from './TestimonialSlider';
import { ReviewForm } from './ReviewForm';

export default async function Testimonials() {
  const reviews = await getPublishedReviews();

  const testimonials: TestimonialItem[] = reviews.map((review) => ({
    quote: review.quote,
    patientName: review.patient_name,
    condition: review.condition || 'Cardiology Patient',
    stars: review.rating,
    consentNote: review.consent_granted ? 'Consent obtained for public display.' : '',
    reviewId: review.id,
    featured: review.featured,
  }));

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
        </div>

        <TestimonialSlider testimonials={testimonials} />

        {/* Patient review submission */}
        <div id="review" className="mx-auto mt-16 w-full max-w-3xl scroll-mt-28">
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}
