'use client';

import React, { useState } from 'react';
import { Star, Send, ShieldAlert, Loader2 } from 'lucide-react';

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      patient_name: String(formData.get('name') || '').trim(),
      condition: String(formData.get('condition') || '').trim(),
      rating,
      quote: String(formData.get('quote') || '').trim(),
      consent_granted: consent,
      contact_email: String(formData.get('email') || '').trim() || undefined,
    };

    setIsSubmitting(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setError(json.error || 'Failed to submit your review. Please try again.');
        return;
      }
      setSuccess(true);
    } catch {
      setError('Failed to submit your review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-dark-panel border-dark-border w-full space-y-4 rounded-2xl border p-8 text-center md:p-12">
        <div className="bg-accent-red/10 text-accent-red mx-auto flex h-12 w-12 items-center justify-center rounded-full">
          <Send className="h-5 w-5" />
        </div>
        <h3 className="font-display text-base font-extrabold tracking-wider text-white uppercase">
          Thank you for sharing
        </h3>
        <p className="text-dark-text-secondary mx-auto max-w-md text-xs leading-relaxed font-light">
          Your review has been submitted successfully. It will appear on the website once verified
          and approved by the clinic.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-accent-red mt-2 inline-block cursor-pointer font-mono text-[10px] font-bold tracking-widest uppercase hover:underline"
        >
          Submit another review
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-dark-panel border-dark-border w-full space-y-6 rounded-2xl border p-8 text-left md:p-12"
    >
      <div className="space-y-2">
        <h3 className="font-display text-base font-extrabold tracking-wider text-white uppercase">
          Share your experience
        </h3>
        <p className="text-dark-text-secondary max-w-md text-[11px] leading-relaxed font-light">
          Your feedback helps other patients. Reviews are published only after verification and
          consent confirmation by the clinic.
        </p>
      </div>

      {error && (
        <div className="bg-accent-red/10 border-accent-red/20 flex items-start gap-3 rounded border p-3.5 text-[11px] text-white">
          <ShieldAlert className="text-accent-red mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <label className="text-dark-text-secondary block font-mono text-[9px] font-bold tracking-wider uppercase">
          RATING
        </label>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              onMouseEnter={() => setHoverRating(n)}
              onMouseLeave={() => setHoverRating(0)}
              className="cursor-pointer"
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
            >
              <Star
                className={`h-7 w-7 transition-colors ${
                  (hoverRating || rating) >= n ? 'text-accent-red fill-current' : 'text-dark-border'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label
            htmlFor="review-name"
            className="text-dark-text-secondary block font-mono text-[9px] font-bold tracking-wider uppercase"
          >
            FULL NAME <span className="text-accent-red">*</span>
          </label>
          <input
            id="review-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="bg-dark-bg border-dark-border focus:border-accent-red w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="review-condition"
            className="text-dark-text-secondary block font-mono text-[9px] font-bold tracking-wider uppercase"
          >
            TREATMENT / CONDITION
          </label>
          <input
            id="review-condition"
            name="condition"
            type="text"
            placeholder="e.g. Post-Angioplasty Patient"
            className="bg-dark-bg border-dark-border focus:border-accent-red w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="review-quote"
          className="text-dark-text-secondary block font-mono text-[9px] font-bold tracking-wider uppercase"
        >
          YOUR EXPERIENCE <span className="text-accent-red">*</span>
        </label>
        <textarea
          id="review-quote"
          name="quote"
          required
          rows={3}
          placeholder="Describe your experience under the doctor's care..."
          className="bg-dark-bg border-dark-border focus:border-accent-red w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="review-email"
          className="text-dark-text-secondary block font-mono text-[9px] font-bold tracking-wider uppercase"
        >
          CONTACT EMAIL <span className="text-accent-red/70">(for verification only)</span>
        </label>
        <input
          id="review-email"
          name="email"
          type="email"
          placeholder="email@example.com"
          className="bg-dark-bg border-dark-border focus:border-accent-red w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="border-dark-border bg-dark-bg mt-0.5 h-4 w-4 rounded accent-[#B42318]"
          required
        />
        <span className="text-dark-text-secondary text-[10px] leading-relaxed font-light">
          I consent to this review being published publicly on the clinic website.{' '}
          <span className="text-accent-red">(Required)</span>
        </span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting || !consent}
        className="bg-accent-red hover:bg-accent-red-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3 font-mono text-[9px] font-bold tracking-widest text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {isSubmitting ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Send className="h-3.5 w-3.5" />
        )}
        {isSubmitting ? 'SUBMITTING...' : 'SUBMIT REVIEW'}
      </button>
    </form>
  );
}
