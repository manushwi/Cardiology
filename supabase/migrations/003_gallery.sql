-- Gallery images for the website
-- Admin uploads images, toggles published, reorders via sort_order

CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '',
  image_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  sort_order INT DEFAULT 0,
  published BOOLEAN DEFAULT false,
  featured BOOLEAN NOT NULL DEFAULT false,
  file_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Public can read only published gallery images
CREATE POLICY "Public read published gallery images" ON gallery_images
  FOR SELECT USING (published = true);

-- Admin full access
CREATE POLICY "Admin manage gallery images" ON gallery_images
  FOR ALL USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));

CREATE INDEX idx_gallery_category ON gallery_images(category);
CREATE INDEX idx_gallery_published ON gallery_images(published);
CREATE INDEX idx_gallery_sort ON gallery_images(sort_order);
CREATE INDEX idx_gallery_featured ON gallery_images(featured);

CREATE TRIGGER update_gallery_images_updated_at BEFORE UPDATE ON gallery_images FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
