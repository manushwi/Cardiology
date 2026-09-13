'use client';

import { useState } from 'react';
import type { SEOMetadata } from '@/types';
import { procedures } from '@/data/procedures';
import { IMAGES, PROCEDURE_IMAGES } from '@/lib/imagekit';
import { auditSeoRow } from '@/lib/seo-audit';
import { SeoEditModal } from './SeoEditModal';
import type { SeoPageEntry } from './SeoDashboard';
import { scoreColor } from './SeoDashboard';

export const PAGE_ENTRIES: SeoPageEntry[] = [
  { page_path: '/', label: 'Home' },
  { page_path: '/about', label: 'About' },
  { page_path: '/gallery', label: 'Gallery' },
  { page_path: '/book-appointment', label: 'Book Appointment' },
];

interface PageEntry extends SeoPageEntry {
  type: 'Page' | 'Procedure';
}

export const ALL_ENTRIES: PageEntry[] = [
  ...PAGE_ENTRIES.map((e) => ({ ...e, type: 'Page' as const })),
  ...procedures.map((p) => ({
    page_path: `/procedures/${p.slug}`,
    label: p.title,
    type: 'Procedure' as const,
  })),
];

function imageFor(page_path: string): string {
  if (page_path.startsWith('/procedures/')) {
    const slug = page_path.split('/')[2] || '';
    return PROCEDURE_IMAGES[slug] || IMAGES.landing;
  }
  return IMAGES.landing;
}

interface PagesTabProps {
  rows: SEOMetadata[];
  saving: boolean;
  onSave: (row: SEOMetadata) => Promise<void>;
  deletingPath: string | null;
  onDelete: (page_path: string) => Promise<void>;
}

export function PagesTab({ rows, saving, onSave, deletingPath, onDelete }: PagesTabProps) {
  const [editingPath, setEditingPath] = useState<string | null>(null);
  const rowMap = new Map(rows.map((r) => [r.page_path, r]));

  const entry = ALL_ENTRIES.find((e) => e.page_path === editingPath);

  const staleRows = rows
    .filter((r) => !ALL_ENTRIES.some((e) => e.page_path === r.page_path))
    .sort((a, b) => a.page_path.localeCompare(b.page_path));

  return (
    <div>
      <div className="mb-4 text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>
        {ALL_ENTRIES.length} pages — Home, About, Gallery, Booking and all procedure pages. Click ✎
        to edit the metadata, social share card and structured data for any page.
      </div>
      <div
        className="overflow-hidden rounded-xl"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr
              className="border-b"
              style={{ backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.04)' }}
            >
              {[
                'Page',
                'Type',
                'OG Image',
                'Score',
                'Meta Title',
                'Meta Description',
                'Actions',
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-2.5 text-left text-[10px] tracking-widest whitespace-nowrap text-white/50 uppercase"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_ENTRIES.map(({ page_path, label, type }) => {
              const p = rowMap.get(page_path);
              const audit = auditSeoRow(p ?? null);
              const sc = scoreColor(audit.score);
              return (
                <tr
                  key={page_path}
                  className="border-b transition-colors hover:bg-white/[0.02]"
                  style={{ borderColor: 'rgba(255,255,255,0.03)' }}
                >
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-white/75">{label}</span>
                    <div className="font-mono text-[10px] text-white/65">{page_path}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase"
                      style={
                        type === 'Procedure'
                          ? { backgroundColor: 'rgba(46,111,158,0.15)', color: 'var(--accent2)' }
                          : {
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              color: 'rgba(255,255,255,0.7)',
                            }
                      }
                    >
                      {type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p?.og_image || imageFor(page_path)}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== IMAGES.landing) img.src = IMAGES.landing;
                      }}
                      className="h-10 w-16 rounded-lg border object-cover"
                      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                      title={p?.og_image || 'Fallback preview'}
                    />
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${sc}`}
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {audit.score}%
                    </span>
                  </td>
                  <td className="max-w-[200px] truncate px-5 py-3.5 text-xs text-white/60">
                    {p?.meta_title || <span className="text-[#EAB308]">Missing</span>}
                  </td>
                  <td className="max-w-[250px] truncate px-5 py-3.5 text-xs text-white/60">
                    {p?.meta_description || <span className="text-[#EAB308]">Missing</span>}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className="inline-flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-md text-xs text-white/50 transition-all hover:bg-[rgba(0,0,0,0.3)] hover:text-[var(--accent2)]"
                      onClick={() => setEditingPath(page_path)}
                    >
                      ✎
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {staleRows.length > 0 && (
        <div
          className="mt-4 rounded-xl p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(234,179,8,0.2)' }}
        >
          <div className="mb-1 text-[10px] tracking-widest text-[#EAB308] uppercase">
            Stale records ({staleRows.length})
          </div>
          <div className="mb-3 text-xs text-white/50">
            Metadata rows for pages that no longer exist on the site — they aren't shown above and
            don't count toward your score, so you can safely remove them.
          </div>
          <ul className="space-y-2">
            {staleRows.map((r) => (
              <li
                key={r.page_path}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2"
                style={{
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs text-white/75">{r.page_path}</div>
                  {r.updated_at && (
                    <div className="text-[10px] text-white/40">
                      updated {new Date(r.updated_at).toLocaleString()}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  disabled={deletingPath === r.page_path}
                  onClick={() => onDelete(r.page_path)}
                  className="shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium text-[#F87171] transition-all hover:bg-[rgba(239,68,68,0.12)] disabled:animate-pulse disabled:opacity-50"
                >
                  {deletingPath === r.page_path ? 'Deleting…' : 'Delete'}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {editingPath && entry && (
        <SeoEditModal
          title={entry.label}
          path={entry.page_path}
          row={rowMap.get(entry.page_path) ?? null}
          defaultOgImage={imageFor(entry.page_path)}
          saving={saving}
          onCancel={() => setEditingPath(null)}
          onSave={async (row) => {
            await onSave(row);
            setEditingPath(null);
          }}
        />
      )}
    </div>
  );
}
