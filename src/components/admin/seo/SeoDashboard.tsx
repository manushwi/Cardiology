'use client';

import { useMemo } from 'react';
import type { SEOMetadata } from '@/types';
import { auditSeoRow } from '@/lib/seo-audit';
import type { SeoIssue } from '@/lib/seo-audit';

export interface SeoPageEntry {
  page_path: string;
  label: string;
}

interface SeoDashboardProps {
  rows: SEOMetadata[];
  loading: boolean;
  entries: SeoPageEntry[];
}

export function scoreColor(score: number): string {
  return score >= 80 ? 'text-[#22C55E]' : score >= 50 ? 'text-[#EAB308]' : 'text-[#EF4444]';
}

function ScoreRing({ score, size = 84 }: { score: number; size?: number }) {
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#22C55E' : score >= 50 ? '#EAB308' : '#EF4444';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <span className={`absolute text-2xl font-semibold ${scoreColor(score)}`}>{score}%</span>
    </div>
  );
}

export function SeoDashboard({ rows, loading, entries }: SeoDashboardProps) {
  const { overall, total, mustFix, recommended, needingAttention, missingRecords } = useMemo(() => {
    const rowMap = new Map(rows.map((r) => [r.page_path, r]));

    // Audit only the pages visible in the Pages tab — ignore stale/orphan
    // rows in the DB that aren't part of the live site.
    const allEntries: (SeoPageEntry & { row: SEOMetadata | null })[] = entries.map((e) => ({
      ...e,
      row: rowMap.get(e.page_path) ?? null,
    }));
    const total = allEntries.length;
    if (total === 0)
      return {
        overall: 0,
        total: 0,
        mustFix: [] as IssueCount[],
        recommended: [] as IssueCount[],
        needingAttention: 0,
        missingRecords: 0,
      };

    const scores = allEntries.map((e) => auditSeoRow(e.row));
    const aggregate = Math.round(scores.reduce((sum, s) => sum + s.score, 0) / total);

    const counts = new Map<string, { label: string; count: number; level: SeoIssue['level'] }>();
    for (const audit of scores) {
      for (const issue of audit.issues) {
        const existing = counts.get(issue.field);
        if (existing) existing.count += 1;
        else counts.set(issue.field, { label: issue.label, count: 1, level: issue.level });
      }
    }

    const byCount = (a: IssueCount, b: IssueCount) => b.count - a.count;
    const all = Array.from(counts.entries())
      .map(([field, info]) => ({ field, ...info }))
      .sort(byCount);

    const mustFix = all.filter((i) => i.level === 'error').sort(byCount);
    const recommended = all.filter((i) => i.level === 'warning').sort(byCount);

    return {
      overall: aggregate,
      total,
      mustFix,
      recommended,
      needingAttention: scores.filter((s) => s.score < 60).length,
      missingRecords: allEntries.filter((e) => !e.row).length,
    };
  }, [rows, entries]);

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

  return (
    <div className="mb-6 space-y-4">
      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3">
        <div
          className="rounded-12 flex items-center gap-4 p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <ScoreRing score={overall} />
          <div>
            <div className="mb-1 text-[10px] tracking-widest text-white/50 uppercase">
              SEO Health Score
            </div>
            <div className="max-w-[180px] text-xs leading-relaxed text-white/55">
              {overall >= 80
                ? 'Looking great — keep it up.'
                : overall >= 50
                  ? 'Decent, but several pages need attention.'
                  : 'Many pages are missing key SEO fields.'}
            </div>
          </div>
        </div>

        {[
          {
            label: 'Pages Audited',
            value: total,
            color: total ? 'text-white/85' : 'text-white/40',
          },
          {
            label: 'Missing SEO Records',
            value: missingRecords,
            color: missingRecords ? 'text-[#EAB308]' : 'text-[#22C55E]',
          },
          {
            label: 'Pages Needing Attention',
            value: needingAttention,
            color: needingAttention ? 'text-[#EF4444]' : 'text-[#22C55E]',
          },
        ].map((card) => (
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

      {mustFix.length > 0 || recommended.length > 0 ? (
        <div
          className="rounded-12 space-y-4 p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {mustFix.length > 0 && (
            <div>
              <div className="mb-3 text-[10px] tracking-widest text-white/50 uppercase">
                Missing (blocks a good score)
              </div>
              <div className="flex flex-wrap gap-2">
                {mustFix.map((issue) => (
                  <span
                    key={issue.field}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs"
                    style={{
                      backgroundColor: 'rgba(239,68,68,0.12)',
                      color: '#F87171',
                      border: '1px solid rgba(239,68,68,0.25)',
                    }}
                  >
                    <strong>{issue.count}</strong>
                    <span>missing {issue.label.toLowerCase()}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
          {recommended.length > 0 && (
            <div>
              <div className="mb-3 text-[10px] tracking-widest text-white/50 uppercase">
                Recommended (optional polish)
              </div>
              <div className="flex flex-wrap gap-2">
                {recommended.map((issue) => (
                  <span
                    key={issue.field}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs"
                    style={{
                      backgroundColor: 'rgba(234,179,8,0.12)',
                      color: '#EAB308',
                      border: '1px solid rgba(234,179,8,0.25)',
                    }}
                  >
                    <strong>{issue.count}</strong>
                    <span>add {issue.label.toLowerCase()}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          className="rounded-12 p-5 text-sm text-white/55"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          All audited pages have a complete SEO profile.
        </div>
      )}
    </div>
  );
}

interface IssueCount {
  field: string;
  label: string;
  count: number;
  level: SeoIssue['level'];
}
