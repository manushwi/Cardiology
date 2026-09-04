-- Add About-page profile fields to doctor_profile (JSONB/TEXT[] for CV data).
-- Run this in the Supabase SQL Editor before using the new Profile editor.
ALTER TABLE doctor_profile
  ADD COLUMN IF NOT EXISTS title TEXT,
  ADD COLUMN IF NOT EXISTS tagline TEXT,
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS skills TEXT[],
  ADD COLUMN IF NOT EXISTS education JSONB DEFAULT '[]',
  ADD COLUMN IF NOT EXISTS experience JSONB DEFAULT '[]',
  ADD COLUMN IF NOT EXISTS specializations JSONB DEFAULT '[]',
  ADD COLUMN IF NOT EXISTS languages JSONB DEFAULT '[]';

-- Backfill the new header fields from existing columns where empty.
UPDATE doctor_profile SET
  title = COALESCE(NULLIF(title, ''), specialization),
  tagline = COALESCE(NULLIF(tagline, ''), biography)
WHERE title IS NULL OR title = '' OR tagline IS NULL OR tagline = '';
