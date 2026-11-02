'use client';

import React, { useEffect, useState } from 'react';
import { ImageKitUpload } from '@/components/admin/ImageKitUpload';
import type { EducationEntry, ExperienceEntry, SpecializationEntry, LanguageEntry } from '@/types';
import { buildDefaultProfile } from '@/lib/profile-defaults';
import type { DoctorProfileData } from '@/lib/profile-defaults';

const inputCls =
  'w-full rounded-8 border px-3 py-2.5 text-sm text-white/70 outline-none focus:border-[var(--accent2)]/40';
const inputStyle = { backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.06)' };
const labelCls = 'mb-1 block text-[10px] uppercase tracking-widest text-white/50';
const listCardStyle = { backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.06)' };

function SectionShell({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 border-t pt-5" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-mono text-xs font-bold tracking-widest text-white/70 uppercase">
            {title}
          </h3>
          {subtitle && <p className="mt-1 text-xs text-white/55">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  invalid = false,
  onClearInvalid,
}: {
  label: string;
  value: string | number | null;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  invalid?: boolean;
  onClearInvalid?: () => void;
}) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <input
        type={type}
        className={inputCls}
        style={{
          ...inputStyle,
          borderColor: invalid ? 'rgba(239,68,68,0.65)' : inputStyle.borderColor,
          boxShadow: invalid ? '0 0 0 1px rgba(239,68,68,0.35) inset' : undefined,
        }}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={(e) => {
          onChange(e.target.value);
          if (onClearInvalid) onClearInvalid();
        }}
      />
      {invalid && <p className="mt-1 text-[11px] text-[#EF4444]">This field is required</p>}
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  invalid = false,
  onClearInvalid,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  invalid?: boolean;
  onClearInvalid?: () => void;
}) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <textarea
        rows={rows}
        className={`${inputCls} resize-y`}
        style={{
          ...inputStyle,
          borderColor: invalid ? 'rgba(239,68,68,0.65)' : inputStyle.borderColor,
          boxShadow: invalid ? '0 0 0 1px rgba(239,68,68,0.35) inset' : undefined,
        }}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          if (onClearInvalid) onClearInvalid();
        }}
      />
      {invalid && <p className="mt-1 text-[11px] text-[#EF4444]">This field is required</p>}
    </div>
  );
}

function TagListEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const t = draft.trim();
    if (t && !items.includes(t)) {
      onChange([...items, t]);
      setDraft('');
    }
  };
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <div className="mb-2 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs text-white/80"
            style={{ backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.12)' }}
          >
            {item}
            <button
              type="button"
              className="cursor-pointer text-white/60 hover:text-[#EF4444]"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              aria-label={`Remove ${item}`}
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className={inputCls}
          style={inputStyle}
          value={draft}
          placeholder="Type and press Add"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
        />
        <button
          type="button"
          onClick={add}
          className="shrink-0 cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-white"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          + Add
        </button>
      </div>
    </div>
  );
}

function ListEditor<T>({
  label,
  fields,
  items,
  onChange,
}: {
  label: string;
  fields: { key: string; label: string; placeholder?: string; textarea?: boolean; rows?: number }[];
  items: T[];
  onChange: (items: T[]) => void;
}) {
  const blank = () => {
    const obj: Record<string, string> = {};
    fields.forEach((f) => (obj[f.key] = ''));
    return obj as T;
  };
  const update = (idx: number, key: string, value: string) => {
    onChange(
      items.map((it, i) => {
        if (i !== idx) return it;
        return { ...(it as Record<string, unknown>), [key]: value } as T;
      })
    );
  };
  return (
    <div className="space-y-3">
      <label className={labelCls}>{label}</label>
      {items.map((item, idx) => {
        const rec = item as Record<string, unknown>;
        return (
          <div key={idx} className="rounded-12 space-y-2.5 border p-4" style={listCardStyle}>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/60">#{idx + 1}</span>
              <button
                type="button"
                className="cursor-pointer text-xs text-white/55 hover:text-[#EF4444]"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Remove
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {fields.map((f) =>
                f.textarea ? (
                  <div key={f.key} className="md:col-span-2">
                    <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
                      {f.label}
                    </label>
                    <textarea
                      rows={f.rows ?? 2}
                      className={`${inputCls} resize-y`}
                      style={inputStyle}
                      value={String(rec[f.key] ?? '')}
                      onChange={(e) => update(idx, f.key, e.target.value)}
                    />
                  </div>
                ) : (
                  <div key={f.key}>
                    <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
                      {f.label}
                    </label>
                    <input
                      className={inputCls}
                      style={inputStyle}
                      placeholder={f.placeholder}
                      value={String(rec[f.key] ?? '')}
                      onChange={(e) => update(idx, f.key, e.target.value)}
                    />
                  </div>
                )
              )}
            </div>
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => onChange([...items, blank()])}
        className="cursor-pointer rounded-lg border px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:text-white"
        style={{ borderColor: 'rgba(255,255,255,0.12)' }}
      >
        + Add {label}
      </button>
    </div>
  );
}

function DoctorProfileEditor() {
  const [profile, setProfile] = useState<DoctorProfileData>(buildDefaultProfile());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [missing, setMissing] = useState<Set<string>>(new Set());

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/doctor-profile', { cache: 'no-store' });
        const json = await res.json();
        const defaults = buildDefaultProfile();
        if (json.success && json.data) {
          const d = json.data;
          const savedAddress =
            d.clinic_address || d.contact_details?.address || defaults.clinic_address;
          setProfile({
            ...defaults,
            ...d,
            name: d.name || defaults.name,
            title: d.title || defaults.title,
            specialization: d.specialization || defaults.specialization,
            location: d.location || defaults.location,
            tagline: d.tagline || defaults.tagline,
            biography: d.biography || defaults.biography,
            clinic_address: savedAddress,
            qualifications: d.qualifications?.length ? d.qualifications : defaults.qualifications,
            skills: d.skills?.length ? d.skills : defaults.skills,
            education: d.education?.length ? d.education : defaults.education,
            experience: d.experience?.length ? d.experience : defaults.experience,
            specializations: d.specializations?.length
              ? d.specializations
              : defaults.specializations,
            languages: d.languages?.length ? d.languages : defaults.languages,
            contact_details: {
              ...defaults.contact_details,
              ...(d.contact_details || {}),
              address: savedAddress,
            },
            social_links: { ...(d.social_links || {}) },
          });
        }
      } catch {
        setError('Failed to load doctor profile');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const set = (patch: Partial<DoctorProfileData>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    setSuccess('');
  };

  const setArray = <
    K extends
      'qualifications' | 'skills' | 'education' | 'experience' | 'specializations' | 'languages',
  >(
    key: K,
    value: DoctorProfileData[K]
  ) => set({ [key]: value } as Partial<DoctorProfileData>);

  const clearMissing = (key: string) => {
    setMissing((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  };

  const requiredFields: {
    key: string;
    get: () => string;
  }[] = [
    { key: 'name', get: () => profile.name },
    { key: 'title', get: () => profile.title },
    { key: 'specialization', get: () => profile.specialization },
    { key: 'location', get: () => profile.location },
    { key: 'tagline', get: () => profile.tagline },
    { key: 'biography', get: () => profile.biography },
    { key: 'phone', get: () => profile.contact_details.phone },
    { key: 'email', get: () => profile.contact_details.email },
    { key: 'address', get: () => profile.clinic_address || profile.contact_details.address },
  ];

  const save = async () => {
    const emptyKeys = requiredFields.filter((f) => !f.get().trim()).map((f) => f.key);
    if (emptyKeys.length > 0) {
      setMissing(new Set(emptyKeys));
      setError('Please fill all the fields highlighted in red.');
      setSuccess('');
      return;
    }
    setMissing(new Set());
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const { experience_years, consultation_fee, ...payload } = profile;
      const body: Omit<DoctorProfileData, 'experience_years' | 'consultation_fee'> = {
        ...payload,
        contact_details: {
          ...payload.contact_details,
          address: profile.clinic_address,
        },
      };
      const res = await fetch('/api/doctor-profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save');
      setSuccess('Profile saved. The About page now reflects these changes.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        className="rounded-12 animate-pulse space-y-4 p-6"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i}>
            <div
              className="rounded-8 mb-1 h-3 w-20"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
            <div
              className="rounded-8 h-10 w-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
          </div>
        ))}
      </div>
    );
  }

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="font-mono text-xs font-bold tracking-widest text-white/70 uppercase">
      {children}
    </h3>
  );

  return (
    <div
      className="rounded-12 space-y-6 p-6"
      style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {error && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}
      {success && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(34,197,94,0.08)',
            borderColor: 'rgba(34,197,94,0.2)',
            color: '#22C55E',
          }}
        >
          {success}
        </div>
      )}

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-white/65">
            Edit the doctor's profile here. It is pre-filled from the CV and powers the public About
            page.
          </p>
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition-all disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
        {error && (
          <div
            className="rounded-8 border p-3 text-sm"
            style={{
              backgroundColor: 'rgba(239,68,68,0.08)',
              borderColor: 'rgba(239,68,68,0.2)',
              color: '#EF4444',
            }}
          >
            {error}
          </div>
        )}
        {success && (
          <div
            className="rounded-8 border p-3 text-sm"
            style={{
              backgroundColor: 'rgba(34,197,94,0.08)',
              borderColor: 'rgba(34,197,94,0.2)',
              color: '#22C55E',
            }}
          >
            {success}
          </div>
        )}
      </div>

      {/* BASIC INFO */}
      <SectionShell
        title="Basic Info"
        subtitle="Name, role and location shown in the About header."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            label="Full Name"
            value={profile.name}
            onChange={(v) => set({ name: v })}
            invalid={missing.has('name')}
            onClearInvalid={() => clearMissing('name')}
          />
          <TextField
            label="Professional Title"
            value={profile.title}
            onChange={(v) => set({ title: v })}
            placeholder="e.g. Consultant Interventional Cardiologist"
            invalid={missing.has('title')}
            onClearInvalid={() => clearMissing('title')}
          />
          <TextField
            label="Specialization"
            value={profile.specialization}
            onChange={(v) => set({ specialization: v })}
            invalid={missing.has('specialization')}
            onClearInvalid={() => clearMissing('specialization')}
          />
          <TextField
            label="Location"
            value={profile.location}
            onChange={(v) => set({ location: v })}
            invalid={missing.has('location')}
            onClearInvalid={() => clearMissing('location')}
          />
        </div>
      </SectionShell>

      {/* ABOUT */}
      <SectionShell
        title="About"
        subtitle="A short tagline (shown under the name) and the full biography (about the doctor section)."
      >
        <TextAreaField
          label="Tagline"
          value={profile.tagline}
          onChange={(v) => set({ tagline: v })}
          rows={2}
          invalid={missing.has('tagline')}
          onClearInvalid={() => clearMissing('tagline')}
        />
        <TextAreaField
          label="Biography"
          value={profile.biography}
          onChange={(v) => set({ biography: v })}
          rows={5}
          invalid={missing.has('biography')}
          onClearInvalid={() => clearMissing('biography')}
        />
      </SectionShell>

      {/* PHOTO + CONTACT */}
      <SectionShell
        title="Photo & Contact"
        subtitle="Profile photo, phone, email and social links shown across the site."
      >
        <ImageKitUpload
          label="Profile Photo"
          folder="doctor"
          value={profile.profile_image}
          onChange={(url) => set({ profile_image: url })}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            label="Phone"
            value={profile.contact_details.phone}
            onChange={(v) => set({ contact_details: { ...profile.contact_details, phone: v } })}
            invalid={missing.has('phone')}
            onClearInvalid={() => clearMissing('phone')}
          />
          <TextField
            label="Email"
            value={profile.contact_details.email}
            onChange={(v) => set({ contact_details: { ...profile.contact_details, email: v } })}
            invalid={missing.has('email')}
            onClearInvalid={() => clearMissing('email')}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <TextField
            label="LinkedIn URL"
            value={profile.social_links.linkedin || ''}
            onChange={(v) => set({ social_links: { ...profile.social_links, linkedin: v } })}
          />
          <TextField
            label="Facebook URL"
            value={profile.social_links.facebook || ''}
            onChange={(v) => set({ social_links: { ...profile.social_links, facebook: v } })}
          />
          <TextField
            label="Instagram URL"
            value={profile.social_links.instagram || ''}
            onChange={(v) => set({ social_links: { ...profile.social_links, instagram: v } })}
          />
          <TextField
            label="YouTube URL"
            value={profile.social_links.youtube || ''}
            onChange={(v) => set({ social_links: { ...profile.social_links, youtube: v } })}
          />
        </div>
      </SectionShell>

      {/* EXPERIENCE */}
      <SectionShell
        title="Clinical Experience"
        subtitle="Career history — each entry appears on the About page."
      >
        <ListEditor
          label="Experience"
          fields={[
            { key: 'role', label: 'Role' },
            { key: 'org', label: 'Hospital / Organization' },
            { key: 'period', label: 'Period' },
          ]}
          items={profile.experience}
          onChange={(items) => setArray('experience', items as ExperienceEntry[])}
        />
      </SectionShell>

      {/* EDUCATION */}
      <SectionShell title="Education & Training" subtitle="Degrees and research work.">
        <ListEditor
          label="Education"
          fields={[
            { key: 'degree', label: 'Degree' },
            { key: 'school', label: 'Institution' },
            { key: 'period', label: 'Year / Period' },
            { key: 'detail', label: 'Details', textarea: true, rows: 2 },
            { key: 'research', label: 'Research / Thesis', textarea: true, rows: 2 },
          ]}
          items={profile.education}
          onChange={(items) => setArray('education', items as EducationEntry[])}
        />
      </SectionShell>

      {/* SPECIALIZATIONS */}
      <SectionShell
        title="Clinical Specializations"
        subtitle="Key focus areas shown as cards on the About page."
      >
        <ListEditor
          label="Specialization"
          fields={[
            { key: 'title', label: 'Title' },
            { key: 'desc', label: 'Description', textarea: true, rows: 2 },
          ]}
          items={profile.specializations}
          onChange={(items) => setArray('specializations', items as SpecializationEntry[])}
        />
      </SectionShell>

      {/* SKILLS */}
      <SectionShell title="Skills" subtitle="Clinical & professional skills shown as tags.">
        <TagListEditor
          label="Skills"
          items={profile.skills}
          onChange={(items) => setArray('skills', items)}
        />
      </SectionShell>

      {/* QUALIFICATIONS */}
      <SectionShell
        title="Qualifications & Certifications"
        subtitle="Credentials displayed in the about credentials section."
      >
        <TagListEditor
          label="Qualifications"
          items={profile.qualifications}
          onChange={(items) => setArray('qualifications', items)}
        />
      </SectionShell>

      {/* LANGUAGES */}
      <SectionShell title="Languages" subtitle="Spoken languages shown on the About page.">
        <ListEditor
          label="Language"
          fields={[
            { key: 'name', label: 'Language' },
            { key: 'level', label: 'Proficiency Level' },
          ]}
          items={profile.languages}
          onChange={(items) => setArray('languages', items as LanguageEntry[])}
        />
      </SectionShell>

      {/* CLINIC & MAP */}
      <SectionShell
        title="Clinic & Location Map"
        subtitle="Single clinic address used site-wide and for the footer map."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="md:col-span-1 md:row-span-2">
            <TextField
              label="Clinic Address"
              value={profile.clinic_address}
              onChange={(v) => set({ clinic_address: v })}
              placeholder="e.g. Medical Plaza, Salt Lake, Kolkata 700091"
              invalid={missing.has('address')}
              onClearInvalid={() => clearMissing('address')}
            />
          </div>
          <TextField
            label="Map Latitude (optional)"
            value={profile.clinic_lat ?? ''}
            onChange={(v) => set({ clinic_lat: v === '' ? null : parseFloat(v) })}
          />
          <TextField
            label="Map Longitude (optional)"
            value={profile.clinic_lng ?? ''}
            onChange={(v) => set({ clinic_lng: v === '' ? null : parseFloat(v) })}
          />
          <p className="text-xs text-white/55 md:col-span-2">
            Set Latitude/Longitude for an exact pin. Otherwise the map pin is found from the clinic
            address. Right-click on Google Maps to copy coordinates.
          </p>
        </div>
        {(profile.clinic_address || (profile.clinic_lat != null && profile.clinic_lng != null)) && (
          <div
            className="rounded-12 overflow-hidden border"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <p className="px-4 py-2.5 text-[10px] tracking-widest text-white/50 uppercase">
              Map Preview (updates with the Clinic Address / coordinates above)
            </p>
            <iframe
              title="Clinic address map preview"
              src={`https://maps.google.com/maps?q=${
                profile.clinic_lat != null && profile.clinic_lng != null
                  ? `${profile.clinic_lat},${profile.clinic_lng}`
                  : encodeURIComponent(profile.clinic_address)
              }&z=16&output=embed`}
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        )}
      </SectionShell>

      <div
        className="flex justify-end border-t pt-5"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <button
          onClick={save}
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white transition-all disabled:opacity-50"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </div>
    </div>
  );
}

interface CaseStudyRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  short_description: string | null;
  image: string | null;
  published: boolean;
  updated_at: string;
}

const EMPTY_CASE: CaseStudyRow = {
  id: '',
  title: '',
  slug: '',
  category: 'Cardiology',
  description: '',
  short_description: '',
  image: null,
  published: false,
  updated_at: '',
};

function CaseStudyForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: CaseStudyRow;
  onSave: (data: CaseStudyRow) => Promise<boolean>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<CaseStudyRow>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (patch: Partial<CaseStudyRow>) => setForm((prev) => ({ ...prev, ...patch }));
  const inputCls =
    'w-full rounded-8 border px-3 py-2.5 text-sm text-white/70 outline-none focus:border-[var(--accent2)]/40';
  const inputStyle = { backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.06)' };

  const submit = async () => {
    setSaving(true);
    setError('');
    const ok = await onSave(form);
    if (!ok) setError('Failed to save');
    setSaving(false);
  };

  return (
    <div
      className="rounded-12 space-y-4 border p-5"
      style={{ backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.06)' }}
    >
      {error && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
            Title
          </label>
          <input
            className={inputCls}
            style={inputStyle}
            value={form.title}
            onChange={(e) => set({ title: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
            Slug
          </label>
          <input
            className={`${inputCls} font-mono`}
            style={inputStyle}
            value={form.slug}
            onChange={(e) => set({ slug: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
            Category
          </label>
          <select
            className={inputCls}
            style={inputStyle}
            value={form.category}
            onChange={(e) => set({ category: e.target.value })}
          >
            {[
              'Cardiology',
              'Medical Devices',
              'Surgical Visualization',
              'Pharmaceutical',
              'Anatomy',
              'Patient Education',
            ].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
            Short description
          </label>
          <input
            className={inputCls}
            style={inputStyle}
            value={form.short_description || ''}
            onChange={(e) => set({ short_description: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[10px] tracking-widest text-white/50 uppercase">
          Description
        </label>
        <textarea
          rows={3}
          className={`${inputCls} min-h-[90px] resize-y`}
          style={inputStyle}
          value={form.description}
          onChange={(e) => set({ description: e.target.value })}
        />
      </div>

      <ImageKitUpload
        label="Cover Image"
        folder="case-studies"
        value={form.image}
        onChange={(url) => set({ image: url })}
      />

      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => set({ published: e.target.checked })}
          className="h-4 w-4"
        />
        <span className="text-sm text-white/70">Published</span>
      </label>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={submit}
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-white transition-all disabled:opacity-50"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button
          onClick={onCancel}
          className="cursor-pointer px-4 py-2 text-xs text-white/65 transition-colors hover:text-white/70"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function CaseStudiesManager() {
  const [caseStudies, setCaseStudies] = useState<CaseStudyRow[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/case-studies?all=1', { cache: 'no-store' });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to load');
      setCaseStudies(json.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const create = async (data: CaseStudyRow) => {
    const res = await fetch('/api/case-studies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) return false;
    setCreating(false);
    load();
    return true;
  };

  const update = async (data: CaseStudyRow) => {
    const res = await fetch(`/api/case-studies/${data.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) return false;
    setEditingId(null);
    load();
    return true;
  };

  const togglePublish = async (cs: CaseStudyRow) => {
    await update({ ...cs, published: !cs.published });
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/case-studies/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to delete');
    else load();
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-12 h-20 p-5"
            style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {error && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}

      <div className="text-right">
        <button
          onClick={() => {
            setCreating(true);
            setEditingId(null);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white transition-all"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          + New Case Study
        </button>
      </div>

      {creating && (
        <CaseStudyForm
          initial={{ ...EMPTY_CASE }}
          onSave={create}
          onCancel={() => setCreating(false)}
        />
      )}

      {caseStudies.length === 0 ? (
        <p className="py-8 text-center text-sm text-white/45">No case studies yet.</p>
      ) : (
        caseStudies.map((cs) => (
          <div
            key={cs.id}
            className="rounded-12 p-5"
            style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                {cs.image && (
                  <img
                    src={cs.image}
                    alt=""
                    className="rounded-8 hidden h-16 w-16 object-cover sm:block"
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-semibold text-white/85">{cs.title}</h3>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        cs.published
                          ? 'bg-[rgba(34,197,94,0.08)] text-[#22C55E]'
                          : 'bg-white/5 text-white/55'
                      }`}
                    >
                      {cs.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-white/60">
                    /{cs.slug} · {cs.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePublish(cs)}
                  className="cursor-pointer rounded-lg px-3 py-1.5 text-xs text-white/65 transition-colors hover:text-white/70"
                >
                  {cs.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => {
                    setEditingId(editingId === cs.id ? null : cs.id);
                    setCreating(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-1.5 text-xs text-white/65 transition-colors hover:text-white/70"
                >
                  ✎ Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this case study?')) remove(cs.id);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-1.5 text-xs text-white/50 transition-colors hover:text-[#EF4444]"
                >
                  ✕ Delete
                </button>
              </div>
            </div>
            {editingId === cs.id && (
              <div className="mt-4">
                <CaseStudyForm initial={cs} onSave={update} onCancel={() => setEditingId(null)} />
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export function AdminContentClient() {
  const [tab, setTab] = useState<'profile' | 'cases'>('profile');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white/85">Profile</h2>
        <p className="mt-1 text-sm text-white/60">Edit the doctor's profile and case studies.</p>
      </div>

      <div className="flex gap-1 border-b pb-px" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <button
          onClick={() => setTab('profile')}
          className={`cursor-pointer px-4 py-2.5 text-xs tracking-widest uppercase transition-all ${
            tab === 'profile' ? 'text-white/85' : 'text-white/55 hover:text-white/70'
          }`}
          style={
            tab === 'profile'
              ? { borderBottom: '2px solid var(--accent)', marginBottom: '-1px' }
              : undefined
          }
        >
          Doctor Profile
        </button>
        <button
          onClick={() => setTab('cases')}
          className={`cursor-pointer px-4 py-2.5 text-xs tracking-widest uppercase transition-all ${
            tab === 'cases' ? 'text-white/85' : 'text-white/55 hover:text-white/70'
          }`}
          style={
            tab === 'cases'
              ? { borderBottom: '2px solid var(--accent)', marginBottom: '-1px' }
              : undefined
          }
        >
          Case Studies
        </button>
      </div>

      {tab === 'profile' ? <DoctorProfileEditor /> : <CaseStudiesManager />}
    </div>
  );
}
