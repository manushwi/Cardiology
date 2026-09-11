-- Extended SEO controls: keywords + Open Graph title/description
-- Idempotent + standalone-safe: creates the seo_metadata table if it is
-- missing (with the new columns included), otherwise just adds the columns.
-- Safe to run against any Supabase project, in any order, any number of times.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Ensure the updated-at helper exists (normally created by 001_initial_schema.sql)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DO $$
BEGIN
  IF to_regclass('public.seo_metadata') IS NULL THEN
    -- seo_metadata does not exist yet -> create it fully
    CREATE TABLE seo_metadata (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      page_path TEXT UNIQUE NOT NULL,
      meta_title TEXT,
      meta_description TEXT,
      keywords TEXT[] DEFAULT '{}',
      og_image TEXT,
      og_title TEXT,
      og_description TEXT,
      canonical_url TEXT,
      is_indexable BOOLEAN DEFAULT true,
      structured_data JSONB,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE seo_metadata ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Public read SEO metadata" ON seo_metadata
      FOR SELECT USING (true);

    IF to_regclass('public.admins') IS NOT NULL THEN
      CREATE POLICY "Admin manage SEO" ON seo_metadata
        FOR ALL USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));
    END IF;

    CREATE TRIGGER update_seo_metadata_updated_at
      BEFORE UPDATE ON seo_metadata
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  ELSE
    -- Table exists -> just add the new columns (safe to re-run)
    ALTER TABLE seo_metadata
      ADD COLUMN IF NOT EXISTS keywords TEXT[] DEFAULT '{}',
      ADD COLUMN IF NOT EXISTS og_title TEXT,
      ADD COLUMN IF NOT EXISTS og_description TEXT;
  END IF;
END $$;