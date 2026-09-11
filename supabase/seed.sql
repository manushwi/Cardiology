-- Nanobot Medical - Seed Data
-- Run after migrations

-- Insert default doctor profile (update with real data)
INSERT INTO doctor_profile (
  name,
  specialization,
  biography,
  qualifications,
  experience_years,
  consultation_fee,
  contact_details,
  clinic_address,
  social_links
) VALUES (
  'Dr. Sarah Chen',
  'Interventional Cardiologist',
  'Dr. Sarah Chen is a board-certified interventional cardiologist with over 15 years of experience in complex coronary interventions, structural heart disease, and advanced cardiac imaging. She has performed over 3,000 cardiac procedures and is a recognized leader in the field of transcatheter aortic valve replacement (TAVR) and MitraClip procedures.',
  ARRAY['MD - Harvard Medical School', 'Fellowship - Interventional Cardiology, Johns Hopkins', 'Board Certified - Cardiovascular Disease', 'Board Certified - Interventional Cardiology', 'FACC, FSCAI'],
  15,
  350.00,
  '{"phone": "+1 (555) 123-4567", "email": "appointments@nanobotmedical.com"}',
  'Nanobot Medical Cardiology Center, 123 Heart Health Blvd, Medical District, NYC 10001',
  '{"linkedin": "https://linkedin.com/in/drsarahchen", "twitter": "https://twitter.com/drsarahchen"}'
) ON CONFLICT DO NOTHING;

-- Insert default availability (Mon-Fri 9AM-5PM, 30 min slots)
INSERT INTO availability (day_of_week, start_time, end_time, slot_duration, is_active) VALUES
  (1, '09:00', '17:00', 30, true),  -- Monday
  (2, '09:00', '17:00', 30, true),  -- Tuesday
  (3, '09:00', '17:00', 30, true),  -- Wednesday
  (4, '09:00', '17:00', 30, true),  -- Thursday
  (5, '09:00', '16:00', 30, true)   -- Friday
ON CONFLICT DO NOTHING;

-- Insert sample case studies
INSERT INTO case_studies (title, slug, category, description, short_description, image, published, published_at) VALUES
  (
    'Coronary Stent Deployment Visualization',
    'coronary-stent-deployment',
    'Medical Devices',
    'Comprehensive 3D animation demonstrating the deployment of a drug-eluting coronary stent, including vessel preparation, stent delivery, expansion, and apposition. Created for FDA submission and physician training.',
    '3D visualization of drug-eluting stent deployment in coronary artery',
    '/assets/image (1).webp',
    true,
    NOW()
  ),
  (
    'Heart Failure Pathophysiology Animation',
    'heart-failure-pathophysiology',
    'Cardiology',
    'Detailed animation showing the mechanisms of systolic and diastolic heart failure, including cellular calcium handling, frank-starling mechanism, and neurohormonal compensation. Used in medical education and patient communication.',
    'Animation showing pathophysiology of systolic and diastolic heart failure',
    '/assets/image (2).webp',
    true,
    NOW()
  ),
  (
    'TAVR Procedure Step-by-Step',
    'tavr-procedure',
    'Surgical Visualization',
    'Complete transcatheter aortic valve replacement procedure from vascular access to valve deployment and post-procedure assessment. Includes complications management and valve sizing considerations.',
    'Step-by-step transcatheter aortic valve replacement procedure',
    '/assets/image (3).webp',
    true,
    NOW()
  ),
  (
    'Cardiac Electrophysiology & Arrhythmias',
    'cardiac-electrophysiology',
    'Cardiology',
    'Interactive visualization of the cardiac conduction system, action potentials, and mechanisms of common arrhythmias including atrial fibrillation, ventricular tachycardia, and AV nodal reentrant tachycardia.',
    'Visualization of cardiac conduction system and arrhythmia mechanisms',
    '/assets/image (4).webp',
    true,
    NOW()
  ),
  (
    'Pacemaker Implantation Technique',
    'pacemaker-implantation',
    'Medical Devices',
    'Detailed animation of dual-chamber pacemaker implantation including venous access, lead positioning, threshold testing, and device programming. Covers both transvenous and leadless approaches.',
    'Dual-chamber pacemaker implantation technique and device function',
    '/assets/image (5).webp',
    true,
    NOW()
  ),
  (
    'Atrial Fibrillation Patient Education',
    'atrial-fibrillation-patient-education',
    'Patient Education',
    'Accessible animation explaining atrial fibrillation causes, symptoms, stroke risk, and treatment options including rate control, rhythm control, and anticoagulation. Designed for patient consent and shared decision-making.',
    'Animated explanation of atrial fibrillation for patient understanding',
    '/assets/image (6).webp',
    true,
    NOW()
  )
ON CONFLICT (slug) DO NOTHING;

-- Insert default site settings
INSERT INTO site_settings (setting_key, setting_value) VALUES
  ('site_name', '"Nanobot Medical"'),
  ('site_tagline', '"Visualizing the Heart. Explaining What Matters."'),
  ('contact_email', '"appointments@nanobotmedical.com"'),
  ('contact_phone', '"+1 (555) 123-4567"'),
  ('clinic_address', '"Nanobot Medical Cardiology Center, 123 Heart Health Blvd, Medical District, NYC 10001"'),
  ('social_links', '{"linkedin": "https://linkedin.com/company/nanobotmedical", "twitter": "https://twitter.com/nanobotmedical", "instagram": "https://instagram.com/nanobotmedical"}'),
  ('booking_enabled', 'true'),
  ('video_consultation_enabled', 'true')
ON CONFLICT (setting_key) DO NOTHING;

-- Insert default SEO metadata
INSERT INTO seo_metadata (page_path, meta_title, meta_description, keywords, og_image, canonical_url, is_indexable) VALUES
  ('/', 'Cardiology Medical Animation Studio | Nanobot Medical', 'Premier medical animation studio specializing in cardiology visualizations, surgical procedures, and medical device animations for healthcare communication.', ARRAY['cardiology','medical animation','heart visualization','medical studio'], '/assets/og-default.webp', '/', true),
  ('/cardiology', 'Cardiology Medical Animation Services | Nanobot Medical', 'Specialized cardiology medical animations covering cardiovascular diseases, heart anatomy, surgical procedures, interventional cardiology, and medical device visualizations.', ARRAY['cardiology animation','heart anatomy','cardiovascular','medical device'], '/assets/og-cardiology.webp', '/cardiology', true),
  ('/case-studies', 'Medical Animation Portfolio | Nanobot Medical', 'Explore our portfolio of cardiology, surgical, pharmaceutical, and medical device animations. 500+ cases delivered across 50+ countries.', ARRAY['medical animation portfolio','case studies','animation cases'], '/assets/og-portfolio.webp', '/case-studies', true),
  ('/book-appointment', 'Book Cardiology Consultation | Nanobot Medical', 'Schedule an in-person or video consultation with our expert cardiologist. Flexible scheduling, secure video calls, and personalized cardiac care.', ARRAY['book appointment','cardiologist consultation','video consultation'], '/assets/og-booking.webp', '/book-appointment', true),
  ('/admin', 'Admin Dashboard | Nanobot Medical', 'Admin dashboard for managing appointments, availability, content, and SEO.', ARRAY['admin','dashboard','nanobot medical'], '/assets/og-admin.webp', '/admin', false),
  ('/about', 'About Dr. Saurabh Biswas', 'Portfolio and credentials of Dr. Saurabh Biswas, Consultant Interventional Cardiologist — education, experience, skills, and clinical specializations.', ARRAY['about dr biswas','cardiologist profile','credentials'], '/assets/og-default.webp', '/about', true),
  ('/gallery', 'Gallery | Dr. Saurabh Biswas', 'Explore the medical gallery of Dr. Saurabh Biswas Cardiology practice — procedures, clinic and more.', ARRAY['gallery','medical images','clinic photos'], '/assets/og-default.webp', '/gallery', true),
  ('/procedures/complex-coronary-angioplasty', 'Complex Coronary Angioplasty | Dr. Saurabh Biswas', 'Advanced catheter-based PCI with rotational atherectomy, bifurcation stenting, and IVUS guidance for severely calcified or multi-vessel disease.', ARRAY['complex angioplasty','coronary angioplasty','rotational atherectomy','bifurcation stenting'], '/assets/og-default.webp', '/procedures/complex-coronary-angioplasty', true),
  ('/procedures/pacemaker-implantation', 'Pacemaker Implantation (PPI) | Dr. Saurabh Biswas', 'Permanent pacemaker (PPI) implantation for bradyarrhythmias and conduction blocks, using single, dual, or MRI-conditional pacing systems.', ARRAY['pacemaker','PPI','bradyarrhythmia','pacing system'], '/assets/og-default.webp', '/procedures/pacemaker-implantation', true),
  ('/procedures/icd-crtd-implantation', 'ICD & CRTD Implantation | Dr. Saurabh Biswas', 'Implantable cardioverter-defibrillator (ICD) and cardiac resynchronization therapy defibrillator (CRTD) therapy for high-risk and failing hearts.', ARRAY['ICD','CRTD','defibrillator','resynchronization'], '/assets/og-default.webp', '/procedures/icd-crtd-implantation', true),
  ('/procedures/tavi-tavr', 'TAVI / TAVR Surgery | Dr. Saurabh Biswas', 'Transcatheter aortic valve implantation (TAVI/TAVR) for severe aortic stenosis using a valve delivered through the catheter.', ARRAY['TAVI','TAVR','aortic valve','structured heart'], '/assets/og-default.webp', '/procedures/tavi-tavr', true),
  ('/procedures/asd-vsd-pda-closure', 'ASD, VSD & PDA Closure | Dr. Saurabh Biswas', 'Device closure of atrial septal defects (ASD), ventricular septal defects (VSD), and patent ductus arteriosus (PDA) without open surgery.', ARRAY['ASD closure','VSD','PDA','congenital heart'], '/assets/og-default.webp', '/procedures/asd-vsd-pda-closure', true),
  ('/procedures/radial-coronary-angiography', 'Radial Coronary Angiography | Dr. Saurabh Biswas', 'Diagnostic coronary angiography performed via the radial artery at the wrist, offering lower bleeding risk and faster recovery.', ARRAY['radial angiography','coronary angiography','wrist access'], '/assets/og-default.webp', '/procedures/radial-coronary-angiography', true),
  ('/procedures/rota-ablation-atherectomy', 'Rota-ablation (Atherectomy) | Dr. Saurabh Biswas', 'Diamond-tipped rotational atherectomy to safely clear rock-hard, severely calcified arterial blockages.', ARRAY['rota-ablation','atherectomy','calcified blockages','rotational'], '/assets/og-default.webp', '/procedures/rota-ablation-atherectomy', true),
  ('/procedures/peripheral-angioplasty', 'Peripheral Angioplasty | Dr. Saurabh Biswas', 'Restoring blood flow to the legs to treat severe cramping and prevent limb amputation.', ARRAY['peripheral angioplasty','leg pain','claudication','limb preservation'], '/assets/og-default.webp', '/procedures/peripheral-angioplasty', true),
  ('/procedures/structural-heart-treatment', 'Structural Heart Treatment | Dr. Saurabh Biswas', 'Minimally invasive catheter techniques for structural heart disorders that avoid open-heart surgery.', ARRAY['structural heart','valve repair','minimally invasive'], '/assets/og-default.webp', '/procedures/structural-heart-treatment', true),
ON CONFLICT (page_path) DO NOTHING;