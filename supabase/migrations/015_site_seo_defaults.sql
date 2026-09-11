-- Site-wide SEO / branding defaults for the admin SEO panel.
-- Adds explicit, labeled defaults in site_settings for global metadata
-- (site name, social share image, doctor + clinic contact details used in
-- JSON-LD structured data, social links, opening hours, default keywords).
-- Idempotent: safe to run any number of times; updates stale branding rows.
--
-- NOTE: setting_value is JSONB, so strings are stored as JSON strings.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Ensure the updated-at helper exists (created by 001_initial_schema.sql)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DO $$
BEGIN
  IF to_regclass('public.site_settings') IS NULL THEN
    CREATE TABLE site_settings (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      setting_key TEXT UNIQUE NOT NULL,
      setting_value JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
    CREATE POLICY "Public read site settings" ON site_settings FOR SELECT USING (true);
    IF to_regclass('public.admins') IS NOT NULL THEN
      CREATE POLICY "Admin manage settings" ON site_settings
        FOR ALL USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));
    END IF;
    CREATE TRIGGER update_site_settings_updated_at
      BEFORE UPDATE ON site_settings
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

-- Correct defaults (overwrite any stale "Nanobot Medical" / placeholder rows)
INSERT INTO site_settings (setting_key, setting_value, updated_at)
VALUES
  ('site_name', '"Dr. Saurabh Biswas | Cardiology"', NOW()),
  ('site_tagline', '"Consultant Interventional Cardiologist — Specializing in Coronary Interventions & Structural Heart Care"', NOW()),
  ('site_url', '"https://drbiswascardiology.com"', NOW()),
  ('default_og_image', '"https://ik.imagekit.io/saurabhbiswas/assets/landing.png?tr=w-1200,q-80"', NOW()),
  ('default_og_title', '"Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician"', NOW()),
  ('default_og_description', '"Dr. Saurabh Biswas, Consultant Interventional Cardiologist in Kolkata. Coronary angioplasty, pacemakers, TAVI, structural heart care, pacing and preventive diagnostics — book online."', NOW()),
  ('default_keywords', '["cardiologist kolkata","Dr Saurabh Biswas","interventional cardiologist","angioplasty","pacemaker implant","TAVI","structural heart","heart doctor","cardiac clinic salt lake","book cardiologist appointment online","heart specialist kolkata"]', NOW()),
  ('doctor_name', '"Dr. Saurabh Biswas"', NOW()),
  ('doctor_specialty', '"Consultant Interventional Cardiologist"', NOW()),
  ('doctor_phone', '"+91 7015731540"', NOW()),
  ('doctor_email', '"doctors.beyond.medicine.india@gmail.com"', NOW()),
  ('clinic_name', '"Biswas Heart Care Clinic"', NOW()),
  ('clinic_address', '"Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake"', NOW()),
  ('clinic_city', '"Kolkata"', NOW()),
  ('clinic_region', '"West Bengal"', NOW()),
  ('clinic_postal_code', '"700091"', NOW()),
  ('clinic_country', '"IN"', NOW()),
  ('opening_hours', '"Mo-Fr 09:00-17:00"', NOW()),
  ('social_links', '{"linkedin":"https://linkedin.com/in/dr-saurabh-biswas","twitter":"https://twitter.com/dr_saurabh_biswas","instagram":"https://instagram.com/dr_saurabh_biswas"}', NOW())
ON CONFLICT (setting_key) DO UPDATE
SET setting_value = EXCLUDED.setting_value, updated_at = NOW();