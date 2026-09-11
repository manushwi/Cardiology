'use client';

import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, Trash2, ImageIcon } from 'lucide-react';

interface ImageKitUploadProps {
  value?: string | null;
  onChange: (url: string | null) => void;
  label?: string;
  folder?: string;
}

export function ImageKitUpload({ value, onChange, label, folder = 'admin' }: ImageKitUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Could not read file'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: base64, fileName: file.name, folder }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'Upload failed');
      onChange(json.data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {label && <span className="label">{label}</span>}
      {value ? (
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt=""
            className="border-nanobot-border bg-nanobot-surface h-24 w-24 rounded-lg border object-cover"
          />
          <div className="flex flex-col gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="text-body-sm text-nanobot-electric-blue inline-flex cursor-pointer items-center gap-1.5 font-medium hover:underline"
            >
              <UploadCloud className="h-4 w-4" /> Replace
            </button>
            <button
              onClick={() => onChange(null)}
              className="text-body-sm text-nanobot-error inline-flex cursor-pointer items-center gap-1.5 font-medium hover:underline"
            >
              <Trash2 className="h-4 w-4" /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="border-nanobot-border hover:border-nanobot-electric-blue/50 text-nanobot-text-secondary hover:text-nanobot-text-primary flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 transition-colors disabled:opacity-50"
        >
          {uploading ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-body-sm">Uploading...</span>
            </>
          ) : (
            <>
              <ImageIcon className="h-6 w-6" />
              <span className="text-body-sm">Click to upload an image</span>
              <span className="text-body-sm text-nanobot-text-secondary">
                Stored via ImageKit CDN
              </span>
            </>
          )}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {error && <p className="text-body-sm text-nanobot-error">{error}</p>}
    </div>
  );
}
