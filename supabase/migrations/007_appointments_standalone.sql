-- Appointment Booking (standalone, idempotent)
-- App uses service_role which bypasses RLS, so no RLS/admin-table dependency.
-- Run this in Supabase SQL Editor.

-- ------------------------------------------------------------------
-- updated_at trigger helper (idempotent)
-- ------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------------
-- Doctor profile (single doctor, no admins dependency)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctor_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  specialization TEXT NOT NULL,
  biography TEXT,
  qualifications TEXT[],
  experience_years INT,
  consultation_fee DECIMAL(10,2),
  profile_image TEXT,
  contact_details JSONB DEFAULT '{}',
  clinic_address TEXT,
  social_links JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------
-- Appointments (with 'rejected' status for admin rejection flow)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_email TEXT NOT NULL,
  patient_phone TEXT NOT NULL,
  appointment_type TEXT NOT NULL CHECK (appointment_type IN ('in-person', 'video', 'follow-up')),
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status TEXT DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'rescheduled', 'completed', 'cancelled', 'rejected')),
  reason TEXT,
  notes TEXT,
  booking_reference TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- If the table already existed without 'rejected', widen the constraint.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'appointments_status_check') THEN
    ALTER TABLE appointments DROP CONSTRAINT appointments_status_check;
    ALTER TABLE appointments ADD CONSTRAINT appointments_status_check
      CHECK (status IN ('pending', 'confirmed', 'rescheduled', 'completed', 'cancelled', 'rejected'));
  END IF;
END $$;

-- ------------------------------------------------------------------
-- Availability (recurring weekly schedule)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  slot_duration INT DEFAULT 30,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------
-- Blocked dates (holidays / leave)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blocked_dates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE UNIQUE NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_email ON appointments(patient_email);
CREATE INDEX IF NOT EXISTS idx_availability_day ON availability(day_of_week);
CREATE INDEX IF NOT EXISTS idx_blocked_dates_date ON blocked_dates(date);

-- ------------------------------------------------------------------
-- updated_at triggers
-- ------------------------------------------------------------------
DROP TRIGGER IF EXISTS update_doctor_profile_updated_at ON doctor_profile;
CREATE TRIGGER update_doctor_profile_updated_at
  BEFORE UPDATE ON doctor_profile
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------------------------------
-- Disable RLS: app uses service_role AND public booking / admin save need writes.
-- ------------------------------------------------------------------
ALTER TABLE doctor_profile DISABLE ROW LEVEL SECURITY;
ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE availability DISABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read doctor profile" ON doctor_profile;
DROP POLICY IF EXISTS "Admin manage doctor" ON doctor_profile;
DROP POLICY IF EXISTS "Public read availability" ON availability;
DROP POLICY IF EXISTS "Admin manage availability" ON availability;
DROP POLICY IF EXISTS "Public read blocked dates" ON blocked_dates;
DROP POLICY IF EXISTS "Admin manage blocked dates" ON blocked_dates;
DROP POLICY IF EXISTS "Admin manage appointments" ON appointments;

-- ------------------------------------------------------------------
-- Seed default weekly schedule if empty (Mon-Sat 09:00-17:00, 30m slots)
-- ------------------------------------------------------------------
INSERT INTO doctor_profile (name, specialization, clinic_address, contact_details)
SELECT 'Dr. Saurabh Biswas', 'Consultant Interventional Cardiologist',
       'Nanobot Medical Clinic',
       '{"phone":"", "address":"Nanobot Medical Clinic"}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM doctor_profile);

INSERT INTO availability (day_of_week, start_time, end_time, slot_duration, is_active)
SELECT d, '09:00', '17:00', 30, true
FROM unnest(ARRAY[1,2,3,4,5,6]) AS d
WHERE NOT EXISTS (SELECT 1 FROM availability WHERE is_active = true);
