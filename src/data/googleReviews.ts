/**
 * Static Google reviews.
 *
 * These are hand-picked reviews copied from the clinic's Google Business Profile
 * and pasted in by hand — there is no Google API integration anywhere in this
 * project. To refresh them: open the Google listing, copy the review text, star
 * rating and date, then replace the matching entry below. Nothing else needs to
 * change — the cards, the rating badge and the structured data all read from
 * this file.
 */

export interface GoogleReview {
  /** Stable React key — change it when the entry is replaced. */
  id: string;
  /** Reviewer display name exactly as it appears on Google. */
  authorName: string;
  /**
   * How many reviews the reviewer has left on Google in total — Google shows
   * this under the name, e.g. "3 reviews".
   */
  authorReviewCount?: number;
  /** Star rating, 1–5. */
  rating: number;
  /** Full review body. */
  text: string;
  /** Relative timestamp as shown on Google, e.g. "2 months ago". */
  date: string;
  /**
   * Optional ISO 8601 date (e.g. "2026-08-22"). When present the review is
   * also published in the structured data with a `datePublished`.
   */
  publishedAt?: string;
  /** Optional Google profile photo URL. */
  avatarUrl?: string;
  /** Optional reply from the clinic, as shown under the review on Google. */
  ownerResponse?: string;
}

export interface GoogleReviewsMeta {
  /** Average rating shown on the Google listing. */
  ratingValue: number;
  /** Total number of reviews on the Google listing. */
  reviewCount: number;
  /** Highest possible rating. */
  bestRating: number;
  /** Lowest possible rating. */
  worstRating: number;
}

/**
 * Aggregate rating for the Google listing. Keep in sync with the Google
 * Business Profile — these numbers are also published in the structured data.
 */
export const googleReviewsMeta: GoogleReviewsMeta = {
  ratingValue: 5,
  reviewCount: 2,
  bestRating: 5,
  worstRating: 1,
};

/**
 * Rating as a display string — "5" for whole numbers, "4.9" otherwise. Shared
 * by the badge and the structured data so they can never disagree.
 */
export function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1);
}

/**
 * The reviews below are copied verbatim from the Google Business Profile.
 * To refresh them: open the Google listing, copy the review text, star rating
 * and date, then replace the matching entry. Nothing else needs to change —
 * the cards, the rating badge and the structured data all read from this file.
 */
export const googleReviews: GoogleReview[] = [
  {
    id: 'google-mayank-pal',
    authorName: 'Mayank Pal',
    authorReviewCount: 3,
    rating: 5,
    text: 'The way of talking and treatimg the patient is outstanding.',
    date: '2 days ago',
    publishedAt: '2026-10-20',
  },
  {
    id: 'google-manushwi-raj-bhardwaj',
    authorName: 'Manushwi Raj Bhardwaj',
    authorReviewCount: 2,
    rating: 5,
    text: 'Excellent experience with Dr. Saurabh Biswas. He is professional, knowledgeable, and explains medical concerns clearly and patiently. His polite behavior and reassuring approach make patients feel comfortable and confident. Highly recommended for anyone seeking consultation in interventional cardiology.',
    date: '2 days ago',
    publishedAt: '2026-10-20',
  },
];

/**
 * Public URL of the Google Business Profile listing, used by the "View on
 * Google" links. Falls back to the g.page review link with its `/review`
 * suffix stripped, since the two share the same short id.
 */
export function getGoogleBusinessUrl(): string {
  const explicit = process.env['NEXT_PUBLIC_GOOGLE_BUSINESS_URL'];
  if (explicit) return explicit;

  const reviewUrl = process.env['NEXT_PUBLIC_GOOGLE_REVIEW_URL'] || '';
  return reviewUrl.replace(/\/review\/?$/, '');
}
