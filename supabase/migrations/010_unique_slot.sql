-- Prevent double-booking: one appointment per (date, time) for active bookings.
-- A cancelled/rejected appointment frees its slot for reuse.
-- Run this in Supabase SQL Editor (idempotent).

-- Drop any existing index of the same name first so re-runs are safe.
DROP INDEX IF EXISTS idx_one_booking_per_slot;

CREATE UNIQUE INDEX idx_one_booking_per_slot
  ON appointments (appointment_date, appointment_time)
  WHERE status NOT IN ('cancelled', 'rejected');
