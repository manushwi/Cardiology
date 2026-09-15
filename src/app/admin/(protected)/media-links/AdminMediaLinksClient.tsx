'use client';

import React, { useEffect, useState } from 'react';
import { Instagram, Youtube, Plus } from 'lucide-react';
import { toEmbedUrl } from '@/lib/media';

interface MediaLinkRow {
  id: string;
  type: 'instagram' | 'youtube';
  url: string;
  caption: string;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export function AdminMediaLinksClient() {
  const [links, setLinks] = useState<MediaLinkRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'instagram' | 'youtube'>('all');

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formType, setFormType] = useState<'instagram' | 'youtube'>('instagram');
  const [formUrl, setFormUrl] = useState('');
  const [formCaption, setFormCaption] = useState('');
  const [formPublished, setFormPublished] = useState(true);
  const [formError, setFormError] = useState('');
  const [formBusy, setFormBusy] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/media-links', { cache: 'no-store' });
      const json = await res.json();
      if (json.success) setLinks(json.data);
      else setError(json.error || 'Failed to load media links');
    } catch {
      setError('Failed to load media links');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const resetForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setFormType('instagram');
    setFormUrl('');
    setFormCaption('');
    setFormPublished(true);
    setFormError('');
  };

  const openCreate = (type: 'instagram' | 'youtube') => {
    resetForm();
    setFormType(type);
    setFormOpen(true);
  };

  const openEdit = (link: MediaLinkRow) => {
    setEditingId(link.id);
    setFormType(link.type);
    setFormUrl(link.url);
    setFormCaption(link.caption);
    setFormPublished(link.published);
    setFormError('');
    setFormOpen(true);
  };

  const autoExtractUrl = (input: string): string => {
    const trimmed = input.trim();
    if (trimmed.startsWith('http')) return trimmed;
    if (trimmed.includes('instagram.com/reel/') || trimmed.includes('instagram.com/p/')) {
      return `https://${trimmed}`;
    }
    if (
      trimmed.includes('youtu.be/') ||
      trimmed.includes('youtube.com/watch') ||
      trimmed.includes('youtube.com/shorts')
    ) {
      return `https://${trimmed}`;
    }
    return trimmed;
  };

  const handleSubmit = async () => {
    setFormError('');
    const cleanedUrl = autoExtractUrl(formUrl);
    const embedUrl = toEmbedUrl(cleanedUrl, formType);

    if (!formUrl.trim()) {
      setFormError('Please enter a video URL');
      return;
    }

    if (!embedUrl) {
      setFormError(
        formType === 'youtube'
          ? 'Could not find a valid YouTube video ID. Paste a link like https://youtube.com/shorts/abc123 or https://youtu.be/abc123'
          : 'Could not find a valid Instagram Reel ID. Paste a link like https://www.instagram.com/reel/abc123'
      );
      return;
    }

    setFormBusy(true);
    try {
      const payload = {
        type: formType,
        url: embedUrl,
        caption: formCaption || (formType === 'instagram' ? 'Instagram Video' : 'YouTube Video'),
        published: formPublished,
        sort_order: editingId
          ? (links.find((l) => l.id === editingId)?.sort_order ?? 0)
          : links.length,
      };

      let res;
      if (editingId) {
        res = await fetch('/api/media-links', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingId, ...payload }),
        });
      } else {
        res = await fetch('/api/media-links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const json = await res.json();
      if (!json.success) {
        setFormError(json.error || 'Failed to save');
      } else {
        resetForm();
        load();
      }
    } catch {
      setFormError('Failed to save');
    } finally {
      setFormBusy(false);
    }
  };

  const togglePublished = async (id: string, published: boolean) => {
    setBusyId(id);
    setError('');
    const res = await fetch('/api/media-links', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, published }),
    });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to update');
    else load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this media link?')) return;
    setBusyId(id);
    setError('');
    const res = await fetch(`/api/media-links?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to delete');
    else load();
  };

  const filtered = filter === 'all' ? links : links.filter((l) => l.type === filter);
  const instagramCount = links.filter((l) => l.type === 'instagram').length;
  const youtubeCount = links.filter((l) => l.type === 'youtube').length;

  if (loading) {
    return (
      <div className="animate-pulse">
        <div
          className="rounded-8 mb-5 h-6 w-32"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
        />
        <div className="mb-6 flex flex-wrap gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-8 w-24 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
        <div className="grid gap-3.5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-12 h-24 p-5"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white/85">Media Links</h2>
        <button
          onClick={load}
          className="cursor-pointer rounded-full px-4 py-2 text-xs text-white/65 transition-colors hover:text-white/70"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          ↻ Refresh
        </button>
      </div>

      <p className="mb-4 text-xs leading-relaxed text-white/60">
        Manage Instagram Reels and YouTube videos displayed on the homepage. Paste any Instagram
        Reel or YouTube video URL — the embed will be generated automatically.
      </p>

      {error && (
        <div
          className="rounded-8 mb-4 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {(['all', 'instagram', 'youtube'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all"
            style={
              filter === f
                ? { backgroundColor: 'var(--accent)', color: 'white' }
                : {
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.4)',
                  }
            }
          >
            {f === 'all' && `All (${links.length})`}
            {f === 'instagram' && `Instagram (${instagramCount})`}
            {f === 'youtube' && `YouTube (${youtubeCount})`}
          </button>
        ))}

        <div className="ml-auto flex gap-2">
          <button
            onClick={() => openCreate('instagram')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all"
            style={{
              backgroundColor: 'rgba(225,48,108,0.15)',
              border: '1px solid rgba(225,48,108,0.3)',
              color: '#E1306C',
            }}
          >
            <Plus className="h-3 w-3" /> Instagram Reel
          </button>
          <button
            onClick={() => openCreate('youtube')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all"
            style={{
              backgroundColor: 'rgba(255,0,0,0.1)',
              border: '1px solid rgba(255,0,0,0.25)',
              color: '#FF0000',
            }}
          >
            <Plus className="h-3 w-3" /> YouTube Video
          </button>
        </div>
      </div>

      {formOpen && (
        <div
          className="rounded-12 mb-6 p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <h3 className="mb-4 text-sm font-semibold text-white/85">
            {editingId ? 'Edit Media Link' : 'Add Media Link'}
          </h3>

          {formError && (
            <div
              className="rounded-8 mb-4 border p-3 text-xs"
              style={{
                backgroundColor: 'rgba(239,68,68,0.08)',
                borderColor: 'rgba(239,68,68,0.2)',
                color: '#EF4444',
              }}
            >
              {formError}
            </div>
          )}

          <div className="mb-4 flex gap-2">
            <button
              onClick={() => setFormType('instagram')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all"
              style={
                formType === 'instagram'
                  ? {
                      backgroundColor: 'rgba(225,48,108,0.2)',
                      border: '1px solid rgba(225,48,108,0.4)',
                      color: '#E1306C',
                    }
                  : {
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.4)',
                    }
              }
            >
              <Instagram className="h-3 w-3" /> Instagram
            </button>
            <button
              onClick={() => setFormType('youtube')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all"
              style={
                formType === 'youtube'
                  ? {
                      backgroundColor: 'rgba(255,0,0,0.15)',
                      border: '1px solid rgba(255,0,0,0.3)',
                      color: '#FF0000',
                    }
                  : {
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.4)',
                    }
              }
            >
              <Youtube className="h-3 w-3" /> YouTube
            </button>
          </div>

          <div className="mb-3">
            <label className="label">Video URL</label>
            <input
              type="text"
              value={formUrl}
              onChange={(e) => setFormUrl(e.target.value)}
              placeholder={
                formType === 'instagram'
                  ? 'https://www.instagram.com/reel/ABC123/ or just paste the link'
                  : 'https://www.youtube.com/watch?v=ABC123 or https://youtu.be/ABC123'
              }
              className="input"
            />
            <p className="mt-1 text-[11px] text-white/40">
              Paste the full URL or just the video link — embed will be generated automatically
            </p>
          </div>

          <div className="mb-3">
            <label className="label">Caption</label>
            <input
              type="text"
              value={formCaption}
              onChange={(e) => setFormCaption(e.target.value)}
              placeholder="e.g. Cardiac Health Awareness (auto-filled if empty)"
              className="input"
            />
          </div>

          <div className="mb-4 flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-white/60">
              <input
                type="checkbox"
                checked={formPublished}
                onChange={(e) => setFormPublished(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[var(--accent)]"
              />
              Published
            </label>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={formBusy}
              className="cursor-pointer rounded-full px-5 py-2 text-xs font-medium text-white transition-all disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {formBusy ? '...' : editingId ? 'Update' : 'Add Link'}
            </button>
            <button
              onClick={resetForm}
              className="cursor-pointer rounded-full px-5 py-2 text-xs text-white/55 transition-colors hover:text-white/70"
              style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-white/45">
          No {filter !== 'all' ? filter : ''} media links yet. Add one above.
        </div>
      ) : (
        <div className="grid gap-3.5">
          {filtered.map((link) => (
            <div
              key={link.id}
              className="rounded-12 p-5 transition-colors"
              style={{
                backgroundColor: '#161714',
                border: `1px solid ${link.published ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)'}`,
              }}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                      style={{
                        backgroundColor:
                          link.type === 'instagram' ? 'rgba(225,48,108,0.1)' : 'rgba(255,0,0,0.08)',
                        borderColor:
                          link.type === 'instagram' ? 'rgba(225,48,108,0.3)' : 'rgba(255,0,0,0.2)',
                        color: link.type === 'instagram' ? '#E1306C' : '#FF0000',
                      }}
                    >
                      {link.type === 'instagram' ? (
                        <Instagram className="h-3 w-3" />
                      ) : (
                        <Youtube className="h-3 w-3" />
                      )}
                      {link.type === 'instagram' ? 'Instagram' : 'YouTube'}
                    </span>
                    {link.published ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'rgba(34,197,94,0.1)',
                          borderColor: 'rgba(34,197,94,0.3)',
                          color: '#22C55E',
                        }}
                      >
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/40">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mb-1 text-sm font-medium text-white/85">{link.caption}</p>
                  <p className="truncate text-xs text-white/45">{link.url}</p>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end">
                  <button
                    onClick={() => togglePublished(link.id, !link.published)}
                    disabled={busyId === link.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                    style={{
                      backgroundColor: link.published
                        ? 'rgba(34,197,94,0.1)'
                        : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${link.published ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.06)'}`,
                      color: link.published ? '#22C55E' : 'rgba(255,255,255,0.55)',
                    }}
                  >
                    {busyId === link.id ? '...' : link.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    onClick={() => openEdit(link)}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium text-white/55 transition-colors hover:text-[var(--accent)]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => remove(link.id)}
                    disabled={busyId === link.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium text-white/55 transition-colors hover:text-[#EF4444] disabled:opacity-50"
                  >
                    {busyId === link.id ? '...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
