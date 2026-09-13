'use client';

import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import type { SEOMetadata } from '@/types';
import { SeoDashboard } from '@/components/admin/seo/SeoDashboard';
import { PagesTab, ALL_ENTRIES } from '@/components/admin/seo/PagesTab';
import { SiteTab } from '@/components/admin/seo/SiteTab';

const TABS = [
  { id: 'website', label: 'Website' },
  { id: 'pages', label: 'Pages' },
] as const;

type TabId = (typeof TABS)[number]['id'];

interface SiteSettingRow {
  setting_key: string;
  setting_value: unknown;
}

export function AdminSEOClient() {
  const [activeTab, setActiveTab] = useState<TabId>('website');
  const [seoRows, setSeoRows] = useState<SEOMetadata[]>([]);
  const [settings, setSettings] = useState<SiteSettingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState('');
  const [error, setError] = useState('');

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

  const saveSeo = async (row: SEOMetadata) => {
    setSavingKey(row.page_path);
    setError('');
    try {
      const res = await fetch('/api/seo-metadata', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page_path: row.page_path,
          meta_title: row.meta_title || null,
          meta_description: row.meta_description || null,
          keywords: row.keywords || [],
          og_image: row.og_image || null,
          og_title: row.og_title || null,
          og_description: row.og_description || null,
          canonical_url: row.canonical_url || null,
          is_indexable: row.is_indexable,
          structured_data: row.structured_data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save SEO metadata');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSavingKey('');
    }
  };

  const deleteSeo = async (page_path: string) => {
    setSavingKey(`del:${page_path}`);
    setError('');
    try {
      const res = await fetch('/api/seo-metadata', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page_paths: [page_path] }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to delete record');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete');
    } finally {
      setSavingKey('');
    }
  };

  const saveSetting = async (key: string, value: unknown) => {
    setSavingKey(key);
    setError('');
    try {
      const res = await fetch('/api/site-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ setting_key: key, setting_value: value }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save setting');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSavingKey('');
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white/85">SEO &amp; Website Settings</h2>
      </div>

      {error && (
        <div
          className="mb-4 flex items-start gap-3 rounded-lg border p-4"
          style={{ backgroundColor: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.3)' }}
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#EF4444]" />
          <p className="text-sm text-[#EF4444]">{error}</p>
        </div>
      )}

      <div
        className="mb-6 flex gap-1 overflow-x-auto border-b pb-px"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-t-lg border-b-2 px-4 py-2.5 text-xs tracking-widest whitespace-nowrap uppercase transition-all ${
              activeTab === tab.id
                ? '-mb-px border-[var(--accent)] bg-[rgba(46,111,158,0.07)] text-[var(--accent2)]'
                : 'border-transparent text-white/55 hover:text-white/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <SeoDashboard rows={seoRows} loading={loading} entries={ALL_ENTRIES} />

      {activeTab === 'website' && (
        <SiteTab settings={settings} savingKey={savingKey} onSave={saveSetting} />
      )}
      {activeTab === 'pages' && (
        <PagesTab
          rows={seoRows}
          saving={savingKey !== ''}
          onSave={saveSeo}
          deletingPath={savingKey.startsWith('del:') ? savingKey.slice(4) : null}
          onDelete={deleteSeo}
        />
      )}
    </div>
  );
}
