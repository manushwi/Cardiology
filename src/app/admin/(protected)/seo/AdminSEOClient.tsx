'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, ShieldAlert, Save } from 'lucide-react';

interface SEORow {
  id: string;
  page_path: string;
  title: string;
  description: string;
  keywords: string[];
  og_image: string | null;
  og_title: string | null;
  og_description: string | null;
  canonical: string | null;
}

interface SiteSettingRow {
  setting_key: string;
  setting_value: unknown;
}

const PAGE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/book-appointment': 'Book Appointment',
  '/services': 'Services',
  '/about': 'About',
  '/case-studies': 'Case Studies',
  '/testimonials': 'Testimonials',
};

function inputValue(v: unknown): string {
  if (v == null) return '';
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

function parseValue(v: string): unknown {
  const trimmed = v.trim();
  if (trimmed === '') return null;
  if (/^[\d.]+$/.test(trimmed)) return Number(trimmed);
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  return trimmed;
}

export function AdminSEOClient() {
  const [seoRows, setSeoRows] = useState<SEORow[]>([]);
  const [settings, setSettings] = useState<SiteSettingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [seoRes, settingsRes] = await Promise.all([
        fetch('/api/seo-metadata', { cache: 'no-store' }),
        fetch('/api/site-settings', { cache: 'no-store' }),
      ]);
      const seoJson = await seoRes.json();
      const settingsJson = await settingsRes.json();
      if (seoJson.success) setSeoRows(seoJson.data);
      if (settingsJson.success) setSettings(settingsJson.data);
    } catch {
      setError('Failed to load SEO configuration');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const updateSeo = (idx: number, patch: Partial<SEORow>) => {
    setSeoRows((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
    setSuccess('');
  };

  const saveSeo = async (idx: number) => {
    const row = seoRows[idx];
    if (!row) return;
    setSavingKey(row.id);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/seo-metadata', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page_path: row.page_path,
          title: row.title,
          description: row.description,
          keywords: row.keywords,
          og_image: row.og_image,
          og_title: row.og_title,
          og_description: row.og_description,
          canonical: row.canonical,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save SEO metadata');
      setSuccess(`Saved SEO for ${PAGE_LABELS[row.page_path] || row.page_path}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSavingKey('');
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.setting_key === key ? { ...s, setting_value: parseValue(value) } : s))
    );
    setSuccess('');
  };

  const saveSetting = async (key: string) => {
    const setting = settings.find((s) => s.setting_key === key);
    if (!setting) return;
    setSavingKey(key);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/site-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ setting_key: key, setting_value: setting.setting_value }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save setting');
      setSuccess(`Saved setting "${key}"`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSavingKey('');
    }
  };

  if (loading) {
    return (
      <div className="text-nanobot-text-muted flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  const inputClass = 'input';
  const labelClass = 'label';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">SEO & Settings</h1>
        <p className="text-body text-nanobot-text-secondary mt-1">
          Page-level metadata and global site settings stored in Supabase.
        </p>
      </div>

      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-3 rounded-lg border p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}
      {success && (
        <div className="bg-nanobot-success/10 border-nanobot-success/30 text-nanobot-success text-body-sm rounded-lg border p-4">
          {success}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-h3 font-display text-nanobot-text-primary font-semibold">
          Page SEO Metadata
        </h2>
        {seoRows.length === 0 ? (
          <p className="text-body-sm text-nanobot-text-muted">No SEO metadata rows found.</p>
        ) : (
          seoRows.map((row, idx) => (
            <div key={row.id} className="card space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-nanobot-text-primary min-w-0 font-semibold">
                  {PAGE_LABELS[row.page_path] || row.page_path}
                  <span className="text-body-sm text-nanobot-text-muted ml-2 font-mono font-normal">
                    {row.page_path}
                  </span>
                </h3>
                <button
                  onClick={() => saveSeo(idx)}
                  disabled={savingKey === row.id}
                  className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors disabled:opacity-50"
                >
                  {savingKey === row.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save
                </button>
              </div>

              <div className="space-y-1">
                <label className={labelClass} htmlFor={`seo-title-${idx}`}>
                  Title
                </label>
                <input
                  id={`seo-title-${idx}`}
                  className={inputClass}
                  value={row.title || ''}
                  onChange={(e) => updateSeo(idx, { title: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClass} htmlFor={`seo-desc-${idx}`}>
                  Meta Description
                </label>
                <textarea
                  id={`seo-desc-${idx}`}
                  rows={2}
                  className="input min-h-[60px] resize-y"
                  value={row.description || ''}
                  onChange={(e) => updateSeo(idx, { description: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClass} htmlFor={`seo-kw-${idx}`}>
                  Keywords (comma-separated)
                </label>
                <input
                  id={`seo-kw-${idx}`}
                  className={inputClass}
                  value={row.keywords.join(', ')}
                  onChange={(e) =>
                    updateSeo(idx, {
                      keywords: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-1">
                  <label className={labelClass} htmlFor={`seo-ogimage-${idx}`}>
                    OG Image URL
                  </label>
                  <input
                    id={`seo-ogimage-${idx}`}
                    className={inputClass}
                    value={row.og_image || ''}
                    onChange={(e) => updateSeo(idx, { og_image: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className={labelClass} htmlFor={`seo-ogtitle-${idx}`}>
                    OG Title
                  </label>
                  <input
                    id={`seo-ogtitle-${idx}`}
                    className={inputClass}
                    value={row.og_title || ''}
                    onChange={(e) => updateSeo(idx, { og_title: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className={labelClass} htmlFor={`seo-canonical-${idx}`}>
                    Canonical URL
                  </label>
                  <input
                    id={`seo-canonical-${idx}`}
                    className={inputClass}
                    value={row.canonical || ''}
                    onChange={(e) => updateSeo(idx, { canonical: e.target.value })}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-h3 font-display text-nanobot-text-primary font-semibold">
          Site Settings
        </h2>
        {settings.length === 0 ? (
          <p className="text-body-sm text-nanobot-text-muted">No site settings found.</p>
        ) : (
          settings.map((setting) => (
            <div key={setting.setting_key} className="card space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-nanobot-text-primary text-body min-w-0 font-mono font-semibold break-all">
                  {setting.setting_key}
                </h3>
                <button
                  onClick={() => saveSetting(setting.setting_key)}
                  disabled={savingKey === setting.setting_key}
                  className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors disabled:opacity-50"
                >
                  {savingKey === setting.setting_key ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save
                </button>
              </div>
              <textarea
                rows={2}
                className="input text-body-sm min-h-[60px] resize-y font-mono"
                value={inputValue(setting.setting_value)}
                onChange={(e) => updateSetting(setting.setting_key, e.target.value)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
