import React from 'react';
import { getPublishedReviews } from '@/lib/supabase/queries';
import { siteData } from '@/data/siteData';
import { TestimonialSlider, type TestimonialItem } from './TestimonialSlider';
import { ReviewForm } from './ReviewForm';

export default async function Testimonials() {
  const reviews = await getPublishedReviews();

  const testimonials: TestimonialItem[] =
    reviews.length > 0
      ? reviews.map((review) => ({
          quote: review.quote,
          patientName: review.patient_name,
          condition: review.condition || 'Cardiology Patient',
          stars: review.rating,
          consentNote: review.consent_granted ? 'Consent obtained for public display.' : '',
          reviewId: review.id,
        }))
      : siteData.testimonials;

  return (
    <section
      id="testimonials"
      className="bg-dark-bg border-dark-border relative overflow-hidden border-t px-6 py-24 text-white md:px-12 md:py-32"
      aria-labelledby="testimonials-title"
    >
      {/* Background ambient red glow */}
      <div className="bg-accent-red/3 pointer-events-none absolute bottom-[10%] left-[-15%] h-96 w-96 rounded-full blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center space-y-10 text-center">
        {/* Eyebrow */}
        <div className="space-y-3">
          <span className="text-accent-red block font-mono text-[9px] font-bold tracking-[0.3em] uppercase">
            12 / PATIENT STORIES
          </span>
          <h2
            id="testimonials-title"
            className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase md:text-4xl"
          >
            Testimonials
          </h2>
        </div>

        <TestimonialSlider testimonials={testimonials} />

        {/* Patient review submission */}
        <div id="review" className="w-full max-w-3xl scroll-mt-28">
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}
