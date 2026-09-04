-- Patient Reviews / Testimonials (standalone, idempotent)
-- App uses service_role which bypasses RLS, so no RLS/admin-table dependency.
-- Run this in Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  condition TEXT,
  rating INT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  quote TEXT NOT NULL,
  consent_granted BOOLEAN DEFAULT false,
  contact_email TEXT,
  avatar_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status);
CREATE INDEX IF NOT EXISTS idx_reviews_sort ON reviews(status, sort_order);

-- Disable RLS: app uses service_role AND public submission needs anon writes.
ALTER TABLE reviews DISABLE ROW LEVEL SECURITY;

-- Drop any broken admins-dependent policies if present.
DROP POLICY IF EXISTS "Public read published reviews" ON reviews;
DROP POLICY IF EXISTS "Patient submit reviews" ON reviews;
DROP POLICY IF EXISTS "Admin manage reviews" ON reviews;
