'use client';

import { useState } from 'react';
import type { SEOMetadata } from '@/types';
import { procedures } from '@/data/procedures';
import { IMAGES, PROCEDURE_IMAGES } from '@/lib/imagekit';
import { SeoEditModal } from './SeoEditModal';

export const PAGE_ENTRIES = [
  { page_path: '/', label: 'Home' },
  { page_path: '/about', label: 'About' },
  { page_path: '/gallery', label: 'Gallery' },
  { page_path: '/book-appointment', label: 'Book Appointment' },
];

interface PageEntry {
  page_path: string;
  label: string;
  type: 'Page' | 'Procedure';
}

const ALL_ENTRIES: PageEntry[] = [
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
}

export function PagesTab({ rows, saving, onSave }: PagesTabProps) {
  const [editingPath, setEditingPath] = useState<string | null>(null);
  const rowMap = new Map(rows.map((r) => [r.page_path, r]));

  const entry = ALL_ENTRIES.find((e) => e.page_path === editingPath);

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
              {['Page', 'Type', 'OG Image', 'Meta Title', 'Meta Description', 'Actions'].map(
                (h) => (
                  <th
                    key={h}
                    className="px-5 py-2.5 text-left text-[10px] tracking-widest whitespace-nowrap text-white/50 uppercase"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {ALL_ENTRIES.map(({ page_path, label, type }) => {
              const p = rowMap.get(page_path);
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
                      src={imageFor(page_path)}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== IMAGES.landing) img.src = IMAGES.landing;
                      }}
                      className="h-10 w-16 rounded-lg border object-cover"
                      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                    />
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
