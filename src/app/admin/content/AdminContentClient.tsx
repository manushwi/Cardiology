'use client';

import React, { useEffect, useState } from 'react';
import {
  Loader2,
  ShieldAlert,
  Save,
  FileText,
  Pencil,
  Trash2,
  Plus,
  Stethoscope,
} from 'lucide-react';
import { ImageKitUpload } from '@/components/admin/ImageKitUpload';

// ---------- Doctor Profile ----------

interface DoctorProfileData {
  name: string;
  specialization: string;
  biography: string;
  qualifications: string[];
  experience_years: number;
  consultation_fee: number;
  profile_image: string | null;
  clinic_address: string;
  contact_details: { phone: string; email: string; address: string };
  social_links: { linkedin?: string; twitter?: string; instagram?: string };
}

const EMPTY_PROFILE: DoctorProfileData = {
  name: '',
  specialization: '',
  biography: '',
  qualifications: [],
  experience_years: 0,
  consultation_fee: 0,
  profile_image: null,
  clinic_address: '',
  contact_details: { phone: '', email: '', address: '' },
  social_links: {},
};

function DoctorProfileEditor() {
  const [profile, setProfile] = useState<DoctorProfileData>(EMPTY_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/doctor-profile', { cache: 'no-store' });
        const json = await res.json();
        if (json.success && json.data) {
          setProfile({
            ...EMPTY_PROFILE,
            ...json.data,
            qualifications: json.data.qualifications || [],
            contact_details: {
              phone: '',
              email: '',
              address: '',
              ...(json.data.contact_details || {}),
            },
            social_links: { ...(json.data.social_links || {}) },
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

  const save = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/doctor-profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save');
      setSuccess('Doctor profile saved');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSaving(false);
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
    <div className="card space-y-6 p-6">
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-name">
            Full Name
          </label>
          <input
            id="doc-name"
            className={inputClass}
            value={profile.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-spec">
            Specialization
          </label>
          <input
            id="doc-spec"
            className={inputClass}
            value={profile.specialization}
            onChange={(e) => set({ specialization: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className={labelClass} htmlFor="doc-bio">
          Biography
        </label>
        <textarea
          id="doc-bio"
          rows={4}
          className="input min-h-[120px] resize-y"
          value={profile.biography}
          onChange={(e) => set({ biography: e.target.value })}
        />
      </div>

      <div className="space-y-1">
        <label className={labelClass} htmlFor="doc-quals">
          Qualifications (one per line)
        </label>
        <textarea
          id="doc-quals"
          rows={4}
          className="input min-h-[100px] resize-y"
          value={profile.qualifications.join('\n')}
          onChange={(e) =>
            set({
              qualifications: e.target.value
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-exp">
            Years of Experience
          </label>
          <input
            id="doc-exp"
            type="number"
            className={inputClass}
            value={profile.experience_years}
            onChange={(e) => set({ experience_years: parseInt(e.target.value || '0', 10) })}
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-fee">
            Consultation Fee (INR)
          </label>
          <input
            id="doc-fee"
            type="number"
            className={inputClass}
            value={profile.consultation_fee}
            onChange={(e) => set({ consultation_fee: parseFloat(e.target.value || '0') })}
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-addr">
            Clinic Address
          </label>
          <input
            id="doc-addr"
            className={inputClass}
            value={profile.clinic_address}
            onChange={(e) => set({ clinic_address: e.target.value })}
          />
        </div>
      </div>

      <ImageKitUpload
        label="Profile Photo"
        folder="doctor"
        value={profile.profile_image}
        onChange={(url) => set({ profile_image: url })}
      />

      <div className="border-nanobot-border grid grid-cols-1 gap-6 border-t pt-6 md:grid-cols-3">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-phone">
            Contact Phone
          </label>
          <input
            id="doc-phone"
            className={inputClass}
            value={profile.contact_details.phone}
            onChange={(e) =>
              set({ contact_details: { ...profile.contact_details, phone: e.target.value } })
            }
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-email">
            Contact Email
          </label>
          <input
            id="doc-email"
            type="email"
            className={inputClass}
            value={profile.contact_details.email}
            onChange={(e) =>
              set({ contact_details: { ...profile.contact_details, email: e.target.value } })
            }
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-address">
            Contact Address
          </label>
          <input
            id="doc-address"
            className={inputClass}
            value={profile.contact_details.address}
            onChange={(e) =>
              set({ contact_details: { ...profile.contact_details, address: e.target.value } })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-linkedin">
            LinkedIn URL
          </label>
          <input
            id="doc-linkedin"
            className={inputClass}
            value={profile.social_links.linkedin || ''}
            onChange={(e) =>
              set({ social_links: { ...profile.social_links, linkedin: e.target.value } })
            }
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-twitter">
            Twitter/X URL
          </label>
          <input
            id="doc-twitter"
            className={inputClass}
            value={profile.social_links.twitter || ''}
            onChange={(e) =>
              set({ social_links: { ...profile.social_links, twitter: e.target.value } })
            }
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="doc-instagram">
            Instagram URL
          </label>
          <input
            id="doc-instagram"
            className={inputClass}
            value={profile.social_links.instagram || ''}
            onChange={(e) =>
              set({ social_links: { ...profile.social_links, instagram: e.target.value } })
            }
          />
        </div>
      </div>

      <button
        onClick={save}
        disabled={saving}
        className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-colors disabled:opacity-50"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Save Doctor Profile
      </button>
    </div>
  );
}

// ---------- Case Studies ----------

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
  const inputClass = 'input';
  const labelClass = 'label';

  const submit = async () => {
    setSaving(true);
    setError('');
    const ok = await onSave(form);
    if (!ok) setError('Failed to save case study');
    setSaving(false);
  };

  return (
    <div className="border-nanobot-border bg-nanobot-surface/50 space-y-4 rounded-lg border p-5">
      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-2 rounded-lg border p-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="cs-title">
            Title
          </label>
          <input
            id="cs-title"
            className={inputClass}
            value={form.title}
            onChange={(e) => set({ title: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className={labelClass} htmlFor="cs-slug">
            Slug
          </label>
          <input
            id="cs-slug"
            className={inputClass}
            value={form.slug}
            onChange={(e) => set({ slug: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label className={labelClass} htmlFor="cs-category">
            Category
          </label>
          <select
            id="cs-category"
            className={inputClass}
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
        <div className="space-y-1">
          <label className={labelClass} htmlFor="cs-short">
            Short description
          </label>
          <input
            id="cs-short"
            className={inputClass}
            value={form.short_description || ''}
            onChange={(e) => set({ short_description: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className={labelClass} htmlFor="cs-desc">
          Description
        </label>
        <textarea
          id="cs-desc"
          rows={3}
          className="input min-h-[90px] resize-y"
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
          className="border-nanobot-border bg-nanobot-surface text-nanobot-electric-blue h-4 w-4 rounded"
        />
        <span className="text-body-sm text-nanobot-text-primary">Published</span>
      </label>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={submit}
          disabled={saving}
          className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2 font-medium transition-colors disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save
        </button>
        <button
          onClick={onCancel}
          className="text-nanobot-text-secondary hover:text-nanobot-text-primary text-body-sm inline-flex cursor-pointer items-center gap-2 px-4 py-2 transition-colors"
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
  const [errorMsg, setErrorMsg] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/case-studies?all=1', { cache: 'no-store' });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to load case studies');
      setCaseStudies(json.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load case studies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const create = async (data: CaseStudyRow) => {
    setErrorMsg('');
    const res = await fetch('/api/case-studies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) {
      setErrorMsg(json.error || 'Failed to create');
      return false;
    }
    setCreating(false);
    load();
    return true;
  };

  const update = async (data: CaseStudyRow) => {
    setErrorMsg('');
    const res = await fetch(`/api/case-studies/${data.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) {
      setErrorMsg(json.error || 'Failed to update');
      return false;
    }
    setEditingId(null);
    load();
    return true;
  };

  const togglePublish = async (cs: CaseStudyRow) => {
    await update({ ...cs, published: !cs.published });
  };

  const remove = async (id: string) => {
    setErrorMsg('');
    const res = await fetch(`/api/case-studies/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) setErrorMsg(json.error || 'Failed to delete');
    else load();
  };

  if (loading) {
    return (
      <div className="text-nanobot-text-muted flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-3 rounded-lg border p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}
      {errorMsg && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error text-body-sm rounded-lg border p-4">
          {errorMsg}
        </div>
      )}

      <div className="text-right">
        <button
          onClick={() => {
            setCreating(true);
            setEditingId(null);
          }}
          className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-colors"
        >
          <Plus className="h-4 w-4" /> New Case Study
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
        <p className="text-body-sm text-nanobot-text-muted py-8 text-center">
          No case studies yet.
        </p>
      ) : (
        caseStudies.map((cs) => (
          <div key={cs.id} className="card p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                {cs.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cs.image}
                    alt=""
                    className="border-nanobot-border hidden h-16 w-16 rounded-lg border object-cover sm:block"
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-nanobot-text-primary truncate font-semibold">
                      {cs.title}
                    </h3>
                    <span
                      className={`text-body-sm inline-flex items-center rounded-full px-2 py-0.5 font-medium ${
                        cs.published
                          ? 'bg-nanobot-success/10 text-nanobot-success'
                          : 'bg-nanobot-text-muted/10 text-nanobot-text-muted'
                      }`}
                    >
                      {cs.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-body-sm text-nanobot-text-secondary">
                    /{cs.slug} · {cs.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePublish(cs)}
                  className="text-body-sm text-nanobot-text-secondary hover:text-nanobot-text-primary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors"
                >
                  {cs.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => {
                    setEditingId(editingId === cs.id ? null : cs.id);
                    setCreating(false);
                  }}
                  className="text-body-sm text-nanobot-text-secondary hover:text-nanobot-text-primary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors"
                >
                  <Pencil className="h-4 w-4" /> Edit
                </button>
                <button
                  onClick={() => remove(cs.id)}
                  className="text-body-sm text-nanobot-text-muted hover:text-nanobot-error inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors"
                >
                  <Trash2 className="h-4 w-4" /> Delete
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

// ---------- Page ----------

export function AdminContentClient() {
  const [tab, setTab] = useState<'profile' | 'cases'>('profile');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">Content</h1>
        <p className="text-body text-nanobot-text-secondary mt-1">
          Manage the doctor profile and cardiology case studies.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('profile')}
          className={`text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-medium transition-colors ${
            tab === 'profile'
              ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue border-nanobot-electric-blue/40 border'
              : 'bg-nanobot-surface text-nanobot-text-secondary border-nanobot-border hover:text-nanobot-text-primary border'
          }`}
        >
          <Stethoscope className="h-4 w-4" /> Doctor Profile
        </button>
        <button
          onClick={() => setTab('cases')}
          className={`text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-medium transition-colors ${
            tab === 'cases'
              ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue border-nanobot-electric-blue/40 border'
              : 'bg-nanobot-surface text-nanobot-text-secondary border-nanobot-border hover:text-nanobot-text-primary border'
          }`}
        >
          <FileText className="h-4 w-4" /> Case Studies
        </button>
      </div>

      {tab === 'profile' ? <DoctorProfileEditor /> : <CaseStudiesManager />}
    </div>
  );
}
