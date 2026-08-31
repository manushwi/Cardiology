'use client';

import React, { useEffect, useState } from 'react';
import { Star, Check, X, Trash2, ShieldAlert, Loader2, RotateCcw } from 'lucide-react';

type ReviewStatus = 'pending' | 'published' | 'rejected';

interface ReviewRow {
  id: string;
  patient_name: string;
  condition: string | null;
  rating: number;
  quote: string;
  consent_granted: boolean;
  contact_email: string | null;
  status: ReviewStatus;
  created_at: string;
}

const FILTERS: Array<{ value: ReviewStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'published', label: 'Published' },
  { value: 'rejected', label: 'Rejected' },
];

export function AdminReviewsClient() {
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<ReviewStatus | 'all'>('all');
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/reviews${filter === 'all' ? '' : `?status=${filter}`}`, {
        cache: 'no-store',
      });
      const json = await res.json();
      if (json.success) setReviews(json.data);
      else setError(json.error || 'Failed to load reviews');
    } catch {
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const patch = async (id: string, updates: Partial<ReviewRow>) => {
    setBusyId(id);
    setError('');
    const res = await fetch('/api/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...updates }),
    });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to update review');
    else load();
  };

  const remove = async (id: string) => {
    setBusyId(id);
    setError('');
    const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to delete review');
    else load();
  };

  const renderStars = (n: number) => (
    <span className="text-nanobot-warning flex items-center gap-0.5" aria-label={`${n} stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i <= n ? 'fill-current' : 'opacity-25'}`} />
      ))}
    </span>
  );

  const statusColor: Record<ReviewStatus, string> = {
    pending: 'bg-nanobot-warning/10 text-nanobot-warning',
    published: 'bg-nanobot-success/10 text-nanobot-success',
    rejected: 'bg-nanobot-error/10 text-nanobot-error',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">
            Patient Reviews
          </h1>
          <p className="text-body text-nanobot-text-secondary mt-1">
            Approved reviews appear publicly on the website. Patient submissions arrive as
            &ldquo;Pending&rdquo;.
          </p>
        </div>
        <button
          onClick={load}
          className="text-body-sm text-nanobot-text-secondary hover:text-nanobot-text-primary border-nanobot-border hover:border-nanobot-electric-blue/50 inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 transition-colors"
        >
          <RotateCcw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-3 rounded-lg border p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-body-sm cursor-pointer rounded-full px-4 py-1.5 font-medium transition-colors ${
              filter === f.value
                ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue border-nanobot-electric-blue/40 border'
                : 'bg-nanobot-surface text-nanobot-text-secondary border-nanobot-border hover:text-nanobot-text-primary border'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-nanobot-text-muted flex items-center justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-nanobot-text-muted py-16 text-center">
          <p className="text-body">
            No reviews{filter !== 'all' ? ` with status "${filter}"` : ''} yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="card p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-nanobot-text-primary font-semibold">
                      {review.patient_name}
                    </h3>
                    <span
                      className={`text-body-sm inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${statusColor[review.status]}`}
                    >
                      {review.status}
                    </span>
                    {renderStars(review.rating)}
                  </div>
                  {review.condition && (
                    <p className="text-body-sm text-nanobot-text-secondary mb-2">
                      {review.condition}
                    </p>
                  )}
                  <p className="text-body text-nanobot-text-primary leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="text-body-sm text-nanobot-text-muted mt-3 flex flex-wrap gap-4">
                    <span>Consent: {review.consent_granted ? 'Granted' : 'Not granted'}</span>
                    {review.contact_email && <span>{review.contact_email}</span>}
                    <span>{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end">
                  {review.status === 'pending' && (
                    <>
                      <button
                        onClick={() => patch(review.id, { status: 'published' })}
                        disabled={busyId === review.id}
                        className="text-body-sm bg-nanobot-success/10 text-nanobot-success hover:bg-nanobot-success/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                      >
                        {busyId === review.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                        Approve
                      </button>
                      <button
                        onClick={() => patch(review.id, { status: 'rejected' })}
                        disabled={busyId === review.id}
                        className="text-body-sm bg-nanobot-error/10 text-nanobot-error hover:bg-nanobot-error/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                      >
                        {busyId === review.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                        Reject
                      </button>
                    </>
                  )}
                  {review.status === 'published' && (
                    <button
                      onClick={() => patch(review.id, { status: 'rejected' })}
                      disabled={busyId === review.id}
                      className="text-body-sm bg-nanobot-error/10 text-nanobot-error hover:bg-nanobot-error/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                    >
                      {busyId === review.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                      Unpublish
                    </button>
                  )}
                  {review.status === 'rejected' && (
                    <button
                      onClick={() => patch(review.id, { status: 'pending' })}
                      disabled={busyId === review.id}
                      className="text-body-sm bg-nanobot-warning/10 text-nanobot-warning hover:bg-nanobot-warning/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                    >
                      <RotateCcw className="h-4 w-4" /> Restore
                    </button>
                  )}
                  <button
                    onClick={() => remove(review.id)}
                    disabled={busyId === review.id}
                    className="text-body-sm text-nanobot-text-muted hover:text-nanobot-error inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                  >
                    {busyId === review.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
