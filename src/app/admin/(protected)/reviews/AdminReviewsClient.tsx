'use client';

import React, { useEffect, useState } from 'react';

interface ReviewRow {
  id: string;
  patient_name: string;
  condition: string | null;
  rating: number;
  quote: string;
  consent_granted: boolean;
  contact_email: string | null;
  featured: boolean;
  created_at: string;
}

export function AdminReviewsClient() {
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/reviews', { cache: 'no-store' });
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
  }, []);

  const toggleFeatured = async (id: string, featured: boolean) => {
    setBusyId(id);
    setError('');
    const res = await fetch('/api/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, featured, status: featured ? 'published' : 'pending' }),
    });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to update');
    else load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    setBusyId(id);
    setError('');
    const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to delete');
    else load();
  };

  const renderStars = (n: number) => (
    <span className="flex items-center gap-0.5 text-[#F59E0B]">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`text-xs ${i <= n ? '' : 'opacity-25'}`}>
          ★
        </span>
      ))}
    </span>
  );

  const visible = showFeaturedOnly ? reviews.filter((r) => r.featured) : reviews;

  if (loading) {
    return (
      <div className="animate-pulse">
        <div
          className="rounded-8 mb-5 h-6 w-32"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
        />
        <div className="mb-6 flex flex-wrap gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-8 w-24 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
        <div className="grid gap-3.5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-12 h-32 p-5"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white/85">Patient Reviews</h2>
        <button
          onClick={load}
          className="cursor-pointer rounded-full px-4 py-2 text-xs text-white/65 transition-colors hover:text-white/70"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          ↻ Refresh
        </button>
      </div>

      <p className="mb-4 text-xs leading-relaxed text-white/60">
        Reviews appear on the website only when they are{' '}
        <span className="text-[#A78BFA]">featured</span>. Use the Feature toggle below to show or
        hide a review on the main site.
      </p>

      {error && (
        <div
          className="rounded-8 mb-4 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowFeaturedOnly(false)}
          className="cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all"
          style={
            !showFeaturedOnly
              ? { backgroundColor: 'var(--accent)', color: 'white' }
              : {
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.4)',
                }
          }
        >
          All ({reviews.length})
        </button>
        <button
          onClick={() => setShowFeaturedOnly(true)}
          className="cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all"
          style={
            showFeaturedOnly
              ? { backgroundColor: 'var(--accent)', color: 'white' }
              : {
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.4)',
                }
          }
        >
          ★ Featured ({reviews.filter((r) => r.featured).length})
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="py-16 text-center text-sm text-white/45">
          No {showFeaturedOnly ? 'featured' : ''} reviews yet.
        </div>
      ) : (
        <div className="grid gap-3.5">
          {visible.map((review) => (
            <div
              key={review.id}
              className="rounded-12 p-5 transition-colors"
              style={{
                backgroundColor: '#161714',
                border: `1px solid ${review.featured ? 'rgba(139,92,246,0.35)' : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-white/85">
                      {review.patient_name}
                    </span>
                    {review.featured ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'rgba(139,92,246,0.1)',
                          borderColor: 'rgba(139,92,246,0.3)',
                          color: '#A78BFA',
                        }}
                      >
                        ★ Featured
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/60">
                        Hidden
                      </span>
                    )}
                    {renderStars(review.rating)}
                  </div>
                  {review.condition && (
                    <p className="mb-2 text-xs text-white/60">{review.condition}</p>
                  )}
                  <p className="text-sm leading-relaxed text-white/75">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-white/55">
                    <span>Consent: {review.consent_granted ? 'Granted' : 'Not granted'}</span>
                    {review.contact_email && <span>{review.contact_email}</span>}
                    <span>{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end">
                  <button
                    onClick={() => toggleFeatured(review.id, !review.featured)}
                    disabled={busyId === review.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                    style={{
                      backgroundColor: review.featured
                        ? 'rgba(139,92,246,0.15)'
                        : 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(139,92,246,0.3)',
                      color: review.featured ? '#A78BFA' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {busyId === review.id ? '...' : review.featured ? '★ Unfeature' : '☆ Feature'}
                  </button>
                  <button
                    onClick={() => remove(review.id)}
                    disabled={busyId === review.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium text-white/55 transition-colors hover:text-[#EF4444] disabled:opacity-50"
                  >
                    {busyId === review.id ? '...' : 'Delete'}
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
