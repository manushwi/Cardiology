-- Instagram Reels & YouTube videos shown on the homepage.
-- Admin pastes a video/reel URL; the embed URL is stored here and rendered
-- in the InstagramReels / YouTubeVideos sections.
-- App uses service_role which bypasses RLS, so no RLS/admin-table dependency.

CREATE TABLE IF NOT EXISTS media_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('instagram', 'youtube')),
  url TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  sort_order INT DEFAULT 0,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE media_links DISABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_media_links_type ON media_links(type);
CREATE INDEX IF NOT EXISTS idx_media_links_sort ON media_links(sort_order);
CREATE INDEX IF NOT EXISTS idx_media_links_published ON media_links(published);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_media_links_updated_at ON media_links;
CREATE TRIGGER update_media_links_updated_at BEFORE UPDATE ON media_links FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();