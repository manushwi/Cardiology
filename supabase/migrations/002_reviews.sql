-- Patient Reviews / Testimonials
-- Patients submit reviews (status = pending). Admin approves before public display.

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_name TEXT NOT NULL,
  condition TEXT,
  rating INT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  quote TEXT NOT NULL,
  consent_granted BOOLEAN DEFAULT false,
  contact_email TEXT,
  avatar_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Public can read only published reviews
CREATE POLICY "Public read published reviews" ON reviews
  FOR SELECT USING (status = 'published');

-- Patients can submit reviews, but only as "pending" (admin approval required)
CREATE POLICY "Patient submit reviews" ON reviews
  FOR INSERT WITH CHECK (status = 'pending');

-- Admin full access
CREATE POLICY "Admin manage reviews" ON reviews
  FOR ALL USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));

CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_sort ON reviews(status, sort_order);

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();