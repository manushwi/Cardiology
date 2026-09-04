-- Date-based working days (doctor picks specific dates + work hours)
-- Replaces the weekly day_of_week recurring availability model.
-- Run this in Supabase SQL Editor (idempotent).

CREATE TABLE IF NOT EXISTS working_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE UNIQUE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  slot_duration INT NOT NULL DEFAULT 30 CHECK (slot_duration BETWEEN 5 AND 120),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_working_days_date ON working_days(date);

-- Disable RLS: app uses service_role AND admin public save needs writes.
ALTER TABLE working_days DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read working days" ON working_days;
DROP POLICY IF EXISTS "Admin manage working days" ON working_days;

-- Optional: the old weekly availability table is no longer used by the app.
-- Leave it in place (harmless) unless you want it dropped:
-- DROP TABLE IF EXISTS availability;
