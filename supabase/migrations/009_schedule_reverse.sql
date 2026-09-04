-- Reverse availability model: doctor works EVERY day by default.
-- Doctor only selects OFF days (non-working). Hours are global (one schedule).
-- Replaces the date-based working_days table created by migration 008.
-- Run this in Supabase SQL Editor (idempotent).

-- The doctor works every day by default; off_days holds the exceptions.
DROP TABLE IF EXISTS working_days;

CREATE TABLE IF NOT EXISTS off_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_off_days_date ON off_days(date);

ALTER TABLE off_days DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read off days" ON off_days;
DROP POLICY IF EXISTS "Admin manage off days" ON off_days;

-- Global clinic hours stored on the doctor profile.
ALTER TABLE doctor_profile ADD COLUMN IF NOT EXISTS clinic_start_time TIME DEFAULT '09:00';
ALTER TABLE doctor_profile ADD COLUMN IF NOT EXISTS clinic_end_time TIME DEFAULT '17:00';
ALTER TABLE doctor_profile ADD COLUMN IF NOT EXISTS slot_duration INT DEFAULT 30;
