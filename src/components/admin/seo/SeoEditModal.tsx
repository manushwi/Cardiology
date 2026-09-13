'use client';

import React, { useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { SEOMetadata } from '@/types';
import { ImageKitUpload } from '@/components/admin/ImageKitUpload';
import { auditSeoRow, structuredDataIsValid } from '@/lib/seo-audit';
import { scoreColor } from './SeoDashboard';

interface SeoEditModalProps {
  title: string;
  path: string;
  row: SEOMetadata | null;
  defaultOgImage: string;
  saving: boolean;
  onCancel: () => void;
  onSave: (row: SEOMetadata) => void;
}

function inputValue(v: unknown): string {
  if (v == null) return '';
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

const inputCls =
  'w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white/70 outline-none focus:border-[rgba(78,166,232,0.4)]';
const labelCls = 'mb-1 block text-[10px] uppercase tracking-widest text-white/50';

function Counter({ value, min, max }: { value: number; min: number; max: number }) {
  const perfect = value >= min && value <= max;
  const tooLong = value > max;
  const color = perfect ? '#22C55E' : tooLong ? '#EF4444' : '#EAB308';
  const hint = perfect
    ? `Good range (${min}-${max})`
    : tooLong
      ? `Over ${max} — may be truncated`
      : `Aim for ${min}-${max} characters`;
  return (
    <div className="mt-1 flex items-center justify-between text-[10px]">
      <span style={{ color }}>{hint}</span>
      <span className="font-mono text-white/45">
        {value}/{max}
      </span>
    </div>
  );
}

export function SeoEditModal({
  title,
  path,
  row,
  defaultOgImage,
  saving,
  onCancel,
  onSave,
}: SeoEditModalProps) {
  const [draft, setDraft] = useState<SEOMetadata>(() => {
    const base: SEOMetadata = row ?? {
      id: '',
      page_path: path,
      meta_title: null,
      meta_description: null,
      keywords: [],
      og_image: defaultOgImage,
      og_title: null,
      og_description: null,
      canonical_url: null,
      is_indexable: true,
      structured_data: null,
      updated_at: '',
    };
    // If the page has no saved social image yet, prefill the actual ImageKit
    // URL so a plain Save stores it and the audit stops flagging it as missing.
    return {
      ...base,
      og_image: base.og_image && base.og_image.trim() ? base.og_image : defaultOgImage,
    };
  });

  const set = (patch: Partial<SEOMetadata>) => setDraft((prev) => ({ ...prev, ...patch }));

  const audit = useMemo(() => auditSeoRow(draft), [draft]);

  const insertSchemaTemplate = () => {
    const isProcedure = path.startsWith('/procedures/');
    const baseUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://www.saurabhbiswas.com';
    const url = draft.canonical_url?.trim() || `${baseUrl.replace(/\/$/, '')}${path}`;
    const name = draft.meta_title?.trim() || title;
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': isProcedure ? 'MedicalProcedure' : 'Physician',
      name,
      url,
      description: draft.meta_description?.trim() || '',
    };
    if (!isProcedure) {
      schema['medicalSpecialty'] = 'Cardiologist';
      schema['address'] = {
        '@type': 'PostalAddress',
        addressLocality: 'Kolkata',
        addressCountry: 'IN',
      };
    }
    set({ structured_data: JSON.stringify(schema, null, 2) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div
        className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-6"
        style={{ backgroundColor: '#161714', borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="mb-1 flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-white/85">
            {title} <span className="mx-1 text-white/50">—</span> SEO Settings
          </h3>
          <div
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${scoreColor(audit.score)}`}
            style={{
              backgroundColor: 'rgba(0,0,0,0.2)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            title={audit.issues.map((i) => i.message).join('\n')}
          >
            Live score {audit.score}%
          </div>
        </div>
        <p className="mb-4 font-mono text-[10px] text-white/55">{path}</p>

        {audit.issues.length > 0 && (
          <div
            className="mb-4 space-y-1.5 rounded-lg p-3"
            style={{
              backgroundColor: 'rgba(0,0,0,0.2)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {audit.issues.slice(0, 3).map((issue) => (
              <div
                key={issue.field}
                className="flex items-start gap-1.5 text-[11px] leading-relaxed"
              >
                <span
                  className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: issue.level === 'error' ? '#EF4444' : '#EAB308' }}
                />
                <span
                  style={{
                    color:
                      issue.level === 'error' ? 'rgba(248,113,113,0.9)' : 'rgba(234,179,8,0.9)',
                  }}
                >
                  {issue.message}
                </span>
              </div>
            ))}
            {audit.issues.length > 3 && (
              <div className="text-[10px] text-white/40">+{audit.issues.length - 3} more</div>
            )}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className={labelCls}>Meta Title</label>
            <input
              maxLength={70}
              className={inputCls}
              value={draft.meta_title || ''}
              onChange={(e) => set({ meta_title: e.target.value })}
            />
            <Counter value={draft.meta_title?.length ?? 0} min={30} max={60} />
          </div>
          <div>
            <label className={labelCls}>Meta Description</label>
            <textarea
              rows={2}
              maxLength={200}
              className={`${inputCls} resize-none`}
              value={draft.meta_description || ''}
              onChange={(e) => set({ meta_description: e.target.value })}
            />
            <Counter value={draft.meta_description?.length ?? 0} min={70} max={160} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>OG Title</label>
              <input
                maxLength={60}
                className={inputCls}
                value={draft.og_title || ''}
                onChange={(e) => set({ og_title: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>OG Description</label>
              <input
                maxLength={160}
                className={inputCls}
                value={draft.og_description || ''}
                onChange={(e) => set({ og_description: e.target.value })}
              />
            </div>
          </div>

          <div>
            <span className={labelCls}>OG Image</span>
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <input
                  className={inputCls}
                  placeholder="https://… or upload below"
                  value={draft.og_image || ''}
                  onChange={(e) => set({ og_image: e.target.value })}
                />
              </div>
            </div>
            {draft.og_image && (
              <div
                className="mt-2 flex items-center gap-3 rounded-lg p-2"
                style={{
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={draft.og_image}
                  alt=""
                  loading="lazy"
                  className="h-12 w-20 shrink-0 rounded border border-white/10 object-cover"
                />
                <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-white/50">
                  {draft.og_image}
                </span>
              </div>
            )}
            {draft.og_image === defaultOgImage && (
              <div className="mt-1.5 text-[10px] text-[#EAB308]">
                No image saved yet — using the suggested image. Upload or paste another URL if you
                prefer.
              </div>
            )}
            <div className="mt-2">
              <ImageKitUpload
                value={draft.og_image || null}
                onChange={(url) => set({ og_image: url })}
                folder="seo"
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Canonical URL</label>
            <input
              className={`${inputCls} font-mono`}
              value={draft.canonical_url || ''}
              onChange={(e) => set({ canonical_url: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Keywords (comma-separated)</label>
            <input
              className={inputCls}
              value={(draft.keywords || []).join(', ')}
              onChange={(e) =>
                set({
                  keywords: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Indexing</label>
              <select
                className={inputCls}
                value={draft.is_indexable ? 'index' : 'noindex'}
                onChange={(e) => set({ is_indexable: e.target.value === 'index' })}
              >
                <option value="index">Index</option>
                <option value="noindex">NoIndex</option>
              </select>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className={labelCls}>Structured Data (JSON-LD)</span>
              <button
                type="button"
                onClick={insertSchemaTemplate}
                className="cursor-pointer rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-white/50 transition-all hover:text-[var(--accent2)]"
              >
                Insert template
              </button>
            </div>
            <textarea
              rows={4}
              className={`${inputCls} resize-y font-mono`}
              value={inputValue(draft.structured_data)}
              onChange={(e) => {
                const raw = e.target.value.trim();
                let parsed: unknown = null;
                if (raw) {
                  try {
                    parsed = JSON.parse(raw);
                  } catch {
                    parsed = raw;
                  }
                }
                set({ structured_data: parsed });
              }}
            />
            <div className="mt-1 text-[10px]">
              {structuredDataIsValid(draft.structured_data) ? (
                <span className="text-[#22C55E]">Valid JSON-LD with @type</span>
              ) : inputValue(draft.structured_data).trim() ? (
                <span className="text-[#EAB308]">
                  Enter valid JSON-LD that declares an @type (or a @graph of typed entries) to win
                  rich results.
                </span>
              ) : (
                <span className="text-white/40">Optional — see the Pages list tips.</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/50 transition-all hover:text-white/70 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(draft)}
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white transition-all disabled:animate-pulse disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
