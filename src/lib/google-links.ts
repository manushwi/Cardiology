/**
 * Google Business Profile links.
 *
 * The defaults are hardcoded so the review CTAs can never silently disappear
 * when a deployment is missing an env var — every other public link in this
 * project follows the same pattern. The NEXT_PUBLIC_* env vars override them
 * if the listing ever changes.
 */

const DEFAULT_GOOGLE_REVIEW_URL = 'https://g.page/r/CZaO45yCm__WECE/review';

/** Short link to the clinic's Google review form. */
export function getGoogleReviewUrl(): string {
  return process.env['NEXT_PUBLIC_GOOGLE_REVIEW_URL'] || DEFAULT_GOOGLE_REVIEW_URL;
}

/** Public listing page — the review form URL with its "/review" suffix removed. */
export function getGoogleBusinessUrl(): string {
  const explicit = process.env['NEXT_PUBLIC_GOOGLE_BUSINESS_URL'];
  if (explicit) return explicit;

  return getGoogleReviewUrl().replace(/\/review\/?$/, '');
}
