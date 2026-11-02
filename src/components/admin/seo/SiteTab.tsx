'use client';

import { useEffect, useMemo, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { ImageKitUpload } from '@/components/admin/ImageKitUpload';

interface SiteSettingRow {
  setting_key: string;
  setting_value: unknown;
}

interface SiteTabProps {
  settings: SiteSettingRow[];
  savingKey: string;
  onSave: (key: string, value: unknown) => Promise<void>;
}

function inputValue(v: unknown): string {
  if (v == null) return '';
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

function parseKeywords(v: string): string[] {
  return v
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const labelCls = 'mb-1 block text-[10px] uppercase tracking-widest text-white/50';
const inputCls =
  'w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white/70 outline-none focus:border-[rgba(78,166,232,0.4)]';

const LABELS = {
  site_name: 'Site Name',
  site_tagline: 'Site Tagline',
  site_url: 'Site URL',
  default_og_title: 'Default OG Title',
  default_og_description: 'Default OG Description',
  default_keywords: 'Default Keywords',
  doctor_name: 'Doctor Name',
  doctor_specialty: 'Doctor Specialty / Title',
  doctor_phone: 'Doctor Phone',
  doctor_email: 'Doctor Email',
  clinic_name: 'Clinic Name',
  clinic_address: 'Clinic Street Address',
  clinic_city: 'City',
  clinic_region: 'Region / State',
  clinic_postal_code: 'Postal Code',
  clinic_country: 'Country Code',
  opening_hours: 'Opening Hours (JSON-LD)',
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
} as const;

function label(key: string): string {
  return (LABELS as Record<string, string>)[key] ?? key;
}

function Field({
  label,
  value,
  textarea,
  saveKey,
  savingKey,
  onSave,
}: {
  label: string;
  value: string;
  textarea?: boolean;
  saveKey: string;
  savingKey: string;
  onSave: (next: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setDraft(value), [value]);
  const isSaving = savingKey === saveKey;

  return (
    <div className="space-y-1">
      <label className={labelCls}>{label}</label>
      {textarea ? (
        <textarea
          rows={2}
          className={`${inputCls} resize-y`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      ) : (
        <input className={inputCls} value={draft} onChange={(e) => setDraft(e.target.value)} />
      )}
      <div className="flex justify-end">
        <button
          onClick={() => onSave(draft)}
          disabled={isSaving}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50"
          style={{ backgroundColor: 'rgba(46,111,158,0.12)', color: 'var(--accent2)' }}
        >
          {isSaving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Save className="h-3.5 w-3.5" />
          )}
          Save
        </button>
      </div>
    </div>
  );
}

export function SiteTab({ settings, savingKey, onSave }: SiteTabProps) {
  const map = useMemo(() => {
    const m = new Map<string, unknown>();
    for (const s of settings) {
      let v = s.setting_value;
      if (typeof v === 'string') {
        try {
          v = JSON.parse(v);
        } catch {
          // keep string
        }
      }
      m.set(s.setting_key, v);
    }
    return m;
  }, [settings]);

  const get = (key: string): unknown => map.get(key) ?? '';
  const social = (
    typeof get('social_links') === 'object' && !Array.isArray(get('social_links'))
      ? (get('social_links') as Record<string, string>)
      : {}
  ) as Record<string, string>;

  const save = (key: string, next: string) => onSave(key, next);
  const saveRaw = (key: string, next: unknown) => onSave(key, next);

  return (
    <div className="space-y-4">
      <p className="text-sm text-white/65">
        Global settings that feed the page layout, Open Graph / Twitter share cards, and the Google
        rich-result (JSON-LD) structured data. Act as fallbacks for every page.
      </p>

      {/* Branding & social share */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <h3 className="mb-1 text-sm font-semibold text-white/85">Branding & Social Share</h3>
        <p className="mb-4 text-xs text-white/55">
          Used for the site’s default title, description, share card and the social share image.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label={label('site_name')}
            saveKey="site_name"
            value={String(get('site_name') ?? '')}
            savingKey={savingKey}
            onSave={(v) => save('site_name', v)}
          />
          <Field
            label={label('site_url')}
            saveKey="site_url"
            value={String(get('site_url') ?? '')}
            savingKey={savingKey}
            onSave={(v) => save('site_url', v)}
          />
          <div className="md:col-span-2">
            <Field
              label={label('site_tagline')}
              textarea
              saveKey="site_tagline"
              value={String(get('site_tagline') ?? '')}
              savingKey={savingKey}
              onSave={(v) => save('site_tagline', v)}
            />
          </div>
          <Field
            label={label('default_og_title')}
            saveKey="default_og_title"
            value={String(get('default_og_title') ?? '')}
            savingKey={savingKey}
            onSave={(v) => save('default_og_title', v)}
          />
          <div className="md:col-span-2">
            <Field
              label={label('default_og_description')}
              textarea
              saveKey="default_og_description"
              value={String(get('default_og_description') ?? '')}
              savingKey={savingKey}
              onSave={(v) => save('default_og_description', v)}
            />
          </div>
          <div className="md:col-span-2">
            <span className={labelCls}>Default Social / OG Image</span>
            <ImageKitUpload
              value={String(get('default_og_image') ?? '')}
              onChange={(url) => saveRaw('default_og_image', url ?? '')}
              folder="seo"
            />
            <div className="mt-1 text-xs text-white/55">
              Used for social share cards &amp; OG fallback. Click to upload / replace via ImageKit.
            </div>
          </div>
          <div className="md:col-span-2">
            <Field
              label={label('default_keywords')}
              textarea
              saveKey="default_keywords"
              value={inputValue(get('default_keywords'))}
              savingKey={savingKey}
              onSave={(v) => saveRaw('default_keywords', parseKeywords(v))}
            />
          </div>
        </div>
      </div>

      {/* Doctor & clinic JSON-LD */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <h3 className="mb-1 text-sm font-semibold text-white/85">
          Doctor & Clinic (JSON-LD structured data)
        </h3>
        <p className="mb-4 text-xs text-white/55">
          These values populate the Physician / MedicalClinic rich-result schema on every page.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            'doctor_name',
            'doctor_specialty',
            'doctor_phone',
            'doctor_email',
            'clinic_name',
            'clinic_address',
            'clinic_city',
            'clinic_region',
            'clinic_postal_code',
            'clinic_country',
            'opening_hours',
          ].map((key) => (
            <Field
              key={key}
              label={label(key)}
              saveKey={key}
              value={String(get(key) ?? '')}
              savingKey={savingKey}
              onSave={(v) => save(key, v)}
            />
          ))}
        </div>
      </div>

      {/* Social links */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <h3 className="mb-4 text-sm font-semibold text-white/85">Social Links</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {['linkedin', 'facebook', 'instagram', 'youtube'].map((key) => (
            <Field
              key={key}
              label={label(key)}
              saveKey={`social-${key}`}
              value={social[key] ?? ''}
              savingKey={savingKey}
              onSave={(v) => saveRaw('social_links', { ...social, [key]: v })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
