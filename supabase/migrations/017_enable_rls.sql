-- 017_enable_rls.sql
-- Security fix: Row-Level Security was left DISABLED on these tables by
-- earlier migrations (e.g. 007_appointments_standalone.sql), which made them
-- readable/writable/deletable by anyone with the anon/postgREST key via the
-- public project URL (Supabase "rls_disabled_in_public" critical alert).
--
-- The app performs every read/write on these tables through the service-role
-- client (src/lib/supabase/queries.ts -> getSupabase()), and service role
-- bypasses RLS. Admin sessions are authenticated via Supabase Auth
-- (auth.users role metadata), which does not read public tables. Therefore NO
-- public policies are added: anon and authenticated roles are denied all
-- access, closing the exposure while keeping the app fully functional.

DO $$
DECLARE
  t TEXT;
  tabs TEXT[] := ARRAY[
    'appointments',
    'doctor_profile',
    'availability',
    'blocked_dates',
    'reviews',
    'working_days',
    'off_days',
    'awards',
    'media_links'
  ];
BEGIN
  FOREACH t IN ARRAY tabs LOOP
    IF to_regclass('public.' || t) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    END IF;
  END LOOP;
END $$;

-- Drop any stale policy definitions from earlier schemas that no longer apply
-- (the app no longer uses an admins table or role-based table policies).
DROP POLICY IF EXISTS "Admin manage appointments" ON appointments;
DROP POLICY IF EXISTS "Admin manage availability" ON availability;
DROP POLICY IF EXISTS "Admin manage blocked dates" ON blocked_dates;
DROP POLICY IF EXISTS "Admin manage doctor" ON doctor_profile;
DROP POLICY IF EXISTS "Public read availability" ON availability;
DROP POLICY IF EXISTS "Public read blocked dates" ON blocked_dates;
DROP POLICY IF EXISTS "Public read doctor profile" ON doctor_profile;

-- Tables already RLS-enabled: gallery_images, case_studies, site_settings,
-- seo_metadata, admins (no changes needed).