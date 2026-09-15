'use client';

import React, { useEffect, useRef, useState } from 'react';

interface GalleryImageRow {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  sort_order: number;
  published: boolean;
  featured: boolean;
  file_id?: string | null;
  created_at: string;
}

export function AdminGalleryClient() {
  const [images, setImages] = useState<GalleryImageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/gallery?all=1', { cache: 'no-store' });
      const json = await res.json();
      if (json.success) setImages(json.data);
      else setError(json.error || 'Failed to load gallery');
    } catch {
      setError('Failed to load gallery');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const uploadForm = new FormData();
      uploadForm.append('file', file);
      uploadForm.append('folder', 'gallery');
      uploadForm.append('tags', 'gallery');

      const uploadRes = await fetch('/api/admin/upload', { method: 'POST', body: uploadForm });
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok || !uploadJson.success) {
        throw new Error(uploadJson.error || 'Upload failed');
      }

      const createRes = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image_url: uploadJson.data.url,
          file_id: uploadJson.data.fileId || null,
          category: 'general',
          published: true,
          featured: false,
        }),
      });
      const createJson = await createRes.json();
      if (!createRes.ok || !createJson.success) {
        throw new Error(createJson.error || 'Failed to save image');
      }

      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const remove = async (id: string) => {
    setBusyId(id);
    setError('');
    const res = await fetch(`/api/gallery?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    const json = await res.json();
    setBusyId(null);
    if (!json.success) setError(json.error || 'Failed to delete');
    else load();
  };

  const toggleFeatured = async (img: GalleryImageRow) => {
    setBusyId(img.id);
    setError('');
    const res = await fetch('/api/gallery', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: img.id, featured: !img.featured }),
    });
    const json = await res.json();
    setBusyId(null);
    if (!json.success) setError(json.error || 'Failed to update');
    else load();
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white/85">Gallery</h2>
          <p className="mt-1 text-xs text-white/55">{images.length} images — manage your gallery</p>
        </div>
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="cursor-pointer rounded-full px-4 py-2 text-xs font-medium text-white transition-all duration-300 disabled:opacity-50"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {uploading ? 'Uploading...' : '+ Add Image'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
          disabled={uploading}
        />
      </div>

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

      {loading ? (
        <div className="animate-pulse">
          <div
            className="rounded-12 mb-5 p-8"
            style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="rounded-12 h-12 w-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="rounded-12 aspect-[4/3]"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              />
            ))}
          </div>
        </div>
      ) : images.length === 0 ? (
        <div className="py-16 text-center text-sm text-white/45">
          No images yet. Upload your first image.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="group rounded-12 overflow-hidden"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={img.image_url}
                  alt={img.title || 'Gallery'}
                  className="h-full w-full object-cover"
                />
                {img.featured && (
                  <div
                    className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: 'rgba(34,197,94,0.9)', color: 'white' }}
                  >
                    ★ Featured
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <span
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm transition-all"
                    style={{
                      backgroundColor: img.featured
                        ? 'rgba(34,197,94,0.25)'
                        : 'rgba(255,255,255,0.1)',
                      color: img.featured ? '#22C55E' : 'rgba(255,255,255,0.8)',
                    }}
                    onClick={() => toggleFeatured(img)}
                    title={img.featured ? 'Unfeature (remove from landing)' : 'Feature on landing'}
                  >
                    {busyId === img.id ? '...' : img.featured ? '♥' : '♡'}
                  </span>
                  <span
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm transition-all"
                    style={{ backgroundColor: 'rgba(239,68,68,0.25)', color: '#EF4444' }}
                    onClick={() => {
                      if (confirm('Delete this image from the gallery and ImageKit?'))
                        remove(img.id);
                    }}
                    title="Delete"
                  >
                    {busyId === img.id ? '...' : '✕'}
                  </span>
                </div>
              </div>
              <div className="truncate p-3 text-xs text-white/50">
                {img.title || 'Gallery'}
                {img.featured && <span className="text-[#22C55E]"> · On landing</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
