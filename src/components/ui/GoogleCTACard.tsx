import { ExternalLink, Star } from 'lucide-react';
import { GoogleGIcon } from './GoogleGIcon';
import { getGoogleReviewUrl } from '@/lib/google-links';

const GOOGLE_REVIEW_URL = getGoogleReviewUrl();

export function GoogleCTACard() {
  if (!GOOGLE_REVIEW_URL) return null;

  return (
    <article className="bg-dark-panel border-dark-border mb-6 break-inside-avoid rounded-2xl border p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
          <GoogleGIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">Review us on Google</p>
          <p className="text-dark-text-secondary truncate font-mono text-[10px] tracking-wider uppercase">
            Share your experience
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className="h-3.5 w-3.5 fill-transparent text-[#fbbc04]" />
        ))}
      </div>

      <p className="text-dark-text-secondary mt-3 text-sm leading-relaxed font-light">
        Had a great experience? Sharing it on Google takes under a minute and helps other patients
        find the right care.
      </p>

      <a
        href={GOOGLE_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent hover:bg-accent-hover mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 font-mono text-[11px] font-bold tracking-widest text-white transition-colors"
      >
        WRITE A REVIEW ON GOOGLE
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </article>
  );
}
