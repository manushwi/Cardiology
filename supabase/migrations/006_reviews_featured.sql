-- Patient Reviews: add featured flag (admin can feature reviews on the main website)
-- Run this in Supabase SQL Editor (idempotent)

ALTER TABLE reviews ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_reviews_featured ON reviews(featured);

-- Disable RLS: app uses service_role AND public submission needs anon writes.
ALTER TABLE reviews DISABLE ROW LEVEL SECURITY;

-- Drop any broken admins-dependent policies if present.
DROP POLICY IF EXISTS "Public read published reviews" ON reviews;
DROP POLICY IF EXISTS "Patient submit reviews" ON reviews;
DROP POLICY IF EXISTS "Admin manage reviews" ON reviews;
