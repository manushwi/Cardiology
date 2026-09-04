-- Awards & certificates shown in the public "Awards" section.
-- Admin uploads certificate images + a short description from the admin panel.
-- App uses service_role which bypasses RLS, so no RLS/admin-table dependency.

CREATE TABLE IF NOT EXISTS awards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '',
  image_url TEXT NOT NULL,
  file_id TEXT,
  sort_order INT DEFAULT 0,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE awards DISABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_awards_sort ON awards(sort_order);
CREATE INDEX IF NOT EXISTS idx_awards_published ON awards(published);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_awards_updated_at ON awards;
CREATE TRIGGER update_awards_updated_at BEFORE UPDATE ON awards FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();