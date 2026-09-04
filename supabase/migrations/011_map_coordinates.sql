-- Add optional clinic map coordinates for an exact pin on the footer map.
ALTER TABLE doctor_profile
  ADD COLUMN IF NOT EXISTS clinic_lat DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS clinic_lng DOUBLE PRECISION;
