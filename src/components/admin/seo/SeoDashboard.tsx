'use client';

import { useMemo } from 'react';
import type { SEOMetadata } from '@/types';

interface SeoDashboardProps {
  rows: SEOMetadata[];
  loading: boolean;
}

export function SeoDashboard({ rows, loading }: SeoDashboardProps) {
  const metrics = useMemo(() => {
    const total = rows.length;
    const missingTitle = rows.filter((r) => !r.meta_title).length;
    const missingDesc = rows.filter((r) => !r.meta_description).length;
    const missingOg = rows.filter((r) => !r.og_image).length;
    const missingCanonical = rows.filter((r) => !r.canonical_url).length;
    const missingSchema = rows.filter(
      (r) =>
        !r.structured_data ||
        (typeof r.structured_data === 'object' &&
          Object.keys(r.structured_data as object).length === 0)
    ).length;
    return { total, missingTitle, missingDesc, missingOg, missingCanonical, missingSchema };
  }, [rows]);

  const score = useMemo(() => {
    if (metrics.total === 0) return 0;
    return Math.round(
      ((metrics.total * 5 -
        metrics.missingTitle -
        metrics.missingDesc -
        metrics.missingOg -
        metrics.missingCanonical -
        metrics.missingSchema) /
        (metrics.total * 5)) *
        100
    );
  }, [metrics]);

  const scoreColor =
    score >= 80 ? 'text-[#22C55E]' : score >= 50 ? 'text-[#EAB308]' : 'text-[#EF4444]';

  if (loading) {
    return (
      <div className="mb-6 grid grid-cols-2 gap-3.5 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-12 h-[96px] animate-pulse p-5"
            style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
          />
        ))}
      </div>
    );
  }

  const cards: { label: string; value: string | number; color: string }[] = [
    { label: 'SEO Health Score', value: `${score}%`, color: scoreColor },
    { label: 'Total Pages', value: metrics.total, color: 'text-white/85' },
    {
      label: 'Missing Meta Titles',
      value: metrics.missingTitle,
      color: metrics.missingTitle ? 'text-[#EAB308]' : 'text-[#22C55E]',
    },
    {
      label: 'Missing Descriptions',
      value: metrics.missingDesc,
      color: metrics.missingDesc ? 'text-[#EAB308]' : 'text-[#22C55E]',
    },
    {
      label: 'Missing OG Images',
      value: metrics.missingOg,
      color: metrics.missingOg ? 'text-[#EAB308]' : 'text-[#22C55E]',
    },
    {
      label: 'Missing Canonicals',
      value: metrics.missingCanonical,
      color: metrics.missingCanonical ? 'text-[#EAB308]' : 'text-[#22C55E]',
    },
    {
      label: 'Missing Schema',
      value: metrics.missingSchema,
      color: metrics.missingSchema ? 'text-[#EAB308]' : 'text-[#22C55E]',
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-3.5 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-12 p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="mb-2 text-[10px] tracking-widest text-white/50 uppercase">
            {card.label}
          </div>
          <div className={`text-2xl font-semibold ${card.color}`}>{card.value}</div>
        </div>
      ))}
    </div>
  );
}
