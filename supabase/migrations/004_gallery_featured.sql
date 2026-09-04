-- Gallery: add featured flag and ImageKit file id
-- Run this in Supabase SQL Editor (idempotent)

ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS file_id TEXT;

CREATE INDEX IF NOT EXISTS idx_gallery_featured ON gallery_images(featured);
