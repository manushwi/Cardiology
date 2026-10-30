'use client';

import React, { useState } from 'react';
import { Star, Send, ShieldAlert, Loader2 } from 'lucide-react';
import { GoogleGIcon } from './GoogleGIcon';
import { getGoogleReviewUrl } from '@/lib/google-links';

const GOOGLE_REVIEW_URL = getGoogleReviewUrl();

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [lastQuote, setLastQuote] = useState('');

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
      setLastQuote(payload.quote);
      setSuccess(true);
    } catch {
      setError('Failed to submit your review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleShare = async () => {
    try {
      await navigator.clipboard.writeText(lastQuote);
    } catch {
      // Clipboard access can fail — the Google page still opens.
    }
    window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
  };

  if (success) {
    return (
      <div className="bg-dark-panel border-dark-border w-full space-y-4 rounded-2xl border p-8 text-center md:p-12">
        <div className="bg-accent/10 text-accent mx-auto flex h-12 w-12 items-center justify-center rounded-full">
          <Send className="h-5 w-5" />
        </div>
        <h3 className="font-display text-base font-extrabold tracking-wider text-white uppercase">
          Thank you for sharing
        </h3>
        <p className="text-dark-text-secondary mx-auto max-w-md text-sm leading-relaxed font-light">
          Your review has been submitted successfully. It will appear on the website once verified
          and approved by the clinic.
        </p>

        {GOOGLE_REVIEW_URL && (
          <div className="border-dark-border/40 mx-auto max-w-md space-y-3 border-t pt-6">
            <p className="text-dark-text-secondary text-[13px] leading-relaxed font-light">
              Your experience helps other patients most on Google — would you share it there too?
            </p>
            <button
              type="button"
              onClick={handleGoogleShare}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 font-mono text-[11px] font-bold tracking-widest text-[#1f1f1f] transition-colors hover:bg-[#f1f3f4] sm:w-auto"
            >
              <GoogleGIcon className="h-4 w-4" />
              COPY MY REVIEW &amp; OPEN GOOGLE
            </button>
            <p className="text-dark-text-secondary/40 font-mono text-[10px] tracking-wider uppercase">
              Your review text is copied — paste it on Google
            </p>
          </div>
        )}

        <button
          onClick={() => setSuccess(false)}
          className="text-accent mt-2 inline-block cursor-pointer font-mono text-[12px] font-bold tracking-widest uppercase hover:underline"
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
        <p className="text-dark-text-secondary max-w-md text-[13px] leading-relaxed font-light">
          Your feedback helps other patients. Reviews are published only after verification and
          consent confirmation by the clinic.
        </p>
      </div>

      {error && (
        <div className="bg-accent/10 border-accent/20 flex items-start gap-3 rounded border p-3.5 text-[13px] text-white">
          <ShieldAlert className="text-accent mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <label className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase">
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
                  (hoverRating || rating) >= n ? 'text-accent fill-current' : 'text-dark-border'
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
            className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
          >
            FULL NAME <span className="text-accent">*</span>
          </label>
          <input
            id="review-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-sm text-white focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="review-condition"
            className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
          >
            TREATMENT / CONDITION
          </label>
          <input
            id="review-condition"
            name="condition"
            type="text"
            placeholder="e.g. Post-Angioplasty Patient"
            className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-sm text-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="review-quote"
          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
        >
          YOUR EXPERIENCE <span className="text-accent">*</span>
        </label>
        <textarea
          id="review-quote"
          name="quote"
          required
          rows={3}
          placeholder="Describe your experience under the doctor's care..."
          className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-sm text-white focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="review-email"
          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
        >
          CONTACT EMAIL <span className="text-accent/70">(for verification only)</span>
        </label>
        <input
          id="review-email"
          name="email"
          type="email"
          placeholder="email@example.com"
          className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-sm text-white focus:outline-none"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="border-dark-border bg-dark-bg mt-0.5 h-4 w-4 rounded accent-[#2e6f9e]"
          required
        />
        <span className="text-dark-text-secondary text-[12px] leading-relaxed font-light">
          I consent to this review being published publicly on the clinic website.{' '}
          <span className="text-accent">(Required)</span>
        </span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting || !consent}
        className="bg-accent hover:bg-accent-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3 font-mono text-[11px] font-bold tracking-widest text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
