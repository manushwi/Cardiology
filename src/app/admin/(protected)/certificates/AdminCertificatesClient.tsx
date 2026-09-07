'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Award, Plus, Pencil, Trash2, UploadCloud, Loader2, Eye, EyeOff } from 'lucide-react';

interface AwardRow {
  id: string;
  title: string;
  description: string;
  image_url: string;
  file_id?: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
}

interface FormState {
  title: string;
  description: string;
  image_url: string;
  file_id: string | null;
  published: boolean;
}

const emptyForm: FormState = {
  title: '',
  description: '',
  image_url: '',
  file_id: null,
  published: true,
};

export function AdminCertificatesClient() {
  const [awards, setAwards] = useState<AwardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/awards?all=1', { cache: 'no-store' });
      const json = await res.json();
      if (json.success) setAwards(json.data);
      else setError(json.error || 'Failed to load certificates');
    } catch {
      setError('Failed to load certificates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const openAdd = () => {
    resetForm();
    setFormOpen(true);
  };

  const openEdit = (a: AwardRow) => {
    setForm({
      title: a.title,
      description: a.description,
      image_url: a.image_url,
      file_id: a.file_id ?? null,
      published: a.published,
    });
    setEditingId(a.id);
    setFormOpen(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const uploadForm = new FormData();
      uploadForm.append('file', file);
      uploadForm.append('folder', 'certificates');
      uploadForm.append('tags', 'certificates');

      const uploadRes = await fetch('/api/admin/upload', { method: 'POST', body: uploadForm });
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok || !uploadJson.success) {
        throw new Error(uploadJson.error || 'Upload failed');
      }
      setForm((f) => ({
        ...f,
        image_url: uploadJson.data.url,
        file_id: uploadJson.data.fileId || null,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSave = async () => {
    if (!form.image_url) {
      setError('Please upload a certificate image first');
      return;
    }
    setBusyId('__form__');
    setError('');
    try {
      if (editingId) {
        const res = await fetch('/api/awards', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingId,
            title: form.title,
            description: form.description,
            image_url: form.image_url,
            file_id: form.file_id,
            published: form.published,
          }),
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.error || 'Failed to update certificate');
      } else {
        const res = await fetch('/api/awards', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: form.title,
            description: form.description,
            image_url: form.image_url,
            file_id: form.file_id,
            published: form.published,
            sort_order: awards.length,
          }),
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.error || 'Failed to save certificate');
      }
      setFormOpen(false);
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save certificate');
    } finally {
      setBusyId(null);
    }
  };

  const togglePublished = async (a: AwardRow) => {
    setBusyId(a.id);
    setError('');
    const res = await fetch('/api/awards', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: a.id, published: !a.published }),
    });
    const json = await res.json();
    setBusyId(null);
    if (!json.success) setError(json.error || 'Failed to update');
    else load();
  };

  const remove = async (id: string) => {
    setBusyId(id);
    setError('');
    const res = await fetch(`/api/awards?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    const json = await res.json();
    setBusyId(null);
    if (!json.success) setError(json.error || 'Failed to delete');
    else load();
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#161714',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '12px',
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white/85">
            <Award className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
            Certificates &amp; Awards
          </h2>
          <p className="mt-1 text-xs text-white/30">
            {awards.length} added — these appear in the Awards section on the home page
          </p>
        </div>
        <button
          onClick={openAdd}
          disabled={!!busyId}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white transition-all duration-300 disabled:opacity-50"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Plus className="h-4 w-4" /> Add Certificate
        </button>
      </div>

      {error && (
        <div
          className="mb-4 p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.2)',
            color: '#EF4444',
            borderRadius: '8px',
          }}
        >
          {error}
        </div>
      )}

      {formOpen && (
        <div className="mb-6 p-5" style={cardStyle}>
          <div className="mb-4 text-sm font-medium text-white/70">
            {editingId ? 'Edit certificate' : 'New certificate'}
          </div>

          <div className="mb-4">
            <span className="mb-1.5 block text-xs text-white/40">Certificate image</span>
            {form.image_url ? (
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.image_url}
                  alt="Certificate preview"
                  className="h-24 w-24 rounded-lg border border-white/10 object-cover"
                />
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-white/60 hover:underline"
                  >
                    <UploadCloud className="h-4 w-4" /> Replace
                  </button>
                  <button
                    onClick={() => setForm((f) => ({ ...f, image_url: '', file_id: null }))}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-red-400 hover:underline"
                  >
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 text-xs text-white/40 transition-colors hover:border-white/30 disabled:opacity-50"
                style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadCloud className="h-5 w-5" />
                    Click to upload a certificate image
                  </>
                )}
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
              disabled={uploading}
            />
          </div>

          <div className="mb-4">
            <span className="mb-1.5 block text-xs text-white/40">Title (e.g. DrNB Cardiology)</span>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Certificate / award title"
              className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
              style={{
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />
          </div>

          <div className="mb-4">
            <span className="mb-1.5 block text-xs text-white/40">Description</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="A short description of the certificate..."
              rows={3}
              className="w-full resize-none rounded-lg px-3 py-2.5 text-sm text-white outline-none"
              style={{
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />
          </div>

          <label className="mb-5 flex cursor-pointer items-center gap-2 text-xs text-white/50">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
              className="accent-emerald-500"
            />
            Published (visible on the website)
          </label>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              disabled={busyId === '__form__'}
              className="cursor-pointer rounded-full px-5 py-2 text-xs font-medium text-white transition-all duration-300 disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {busyId === '__form__' ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={() => {
                setFormOpen(false);
                resetForm();
              }}
              className="cursor-pointer rounded-full px-5 py-2 text-xs text-white/50 transition-colors hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            />
          ))}
        </div>
      ) : awards.length === 0 && !formOpen ? (
        <div className="py-16 text-center text-sm text-white/20">
          No certificates yet. Click &quot;Add Certificate&quot; to upload one.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {awards.map((a) => (
            <div key={a.id} className="group overflow-hidden" style={cardStyle}>
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.image_url}
                  alt={a.title || 'Certificate'}
                  className="h-full w-full object-cover"
                />
                {!a.published && (
                  <div
                    className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: 'rgba(234,179,8,0.9)', color: 'white' }}
                  >
                    Hidden
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <span
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm transition-all"
                    style={{
                      backgroundColor: a.published
                        ? 'rgba(255,255,255,0.1)'
                        : 'rgba(34,197,94,0.25)',
                      color: a.published ? 'rgba(255,255,255,0.8)' : '#22C55E',
                    }}
                    onClick={() => togglePublished(a)}
                    title={a.published ? 'Hide from website' : 'Show on website'}
                  >
                    {busyId === a.id ? (
                      '...'
                    ) : a.published ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </span>
                  <span
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm transition-all"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.8)',
                    }}
                    onClick={() => openEdit(a)}
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </span>
                  <span
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm transition-all"
                    style={{ backgroundColor: 'rgba(239,68,68,0.25)', color: '#EF4444' }}
                    onClick={() => {
                      if (confirm('Delete this certificate and its image from ImageKit?'))
                        remove(a.id);
                    }}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="border-t p-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="truncate text-xs font-medium text-white/70">
                  {a.title || 'Untitled'}
                </div>
                {a.description && (
                  <div className="mt-1 line-clamp-2 text-[11px] text-white/30">{a.description}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
