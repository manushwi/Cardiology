-- Seed complete SEO defaults for the admin SEO panel.
-- Standalone + idempotent: ensures the seo_metadata table exists (with all
-- columns) and upserts the default site-page and procedure rows for the
-- Dr. Saurabh Biswas cardiology website. Safe to run any number of times.
--
-- Images (incl. animated procedure GIFs) are served from ImageKit CDN:
--   https://ik.imagekit.io/saurabhbiswas/{assets|procedures}/...

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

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
    ALTER TABLE seo_metadata
      ADD COLUMN IF NOT EXISTS keywords TEXT[] DEFAULT '{}',
      ADD COLUMN IF NOT EXISTS og_title TEXT,
      ADD COLUMN IF NOT EXISTS og_description TEXT;
  END IF;
END $$;

-- Procedures no longer offered (removed from the site) — purge any leftover rows
-- so previously-seeded databases do not keep dead SEO entries.
DELETE FROM seo_metadata
WHERE page_path IN (
  '/procedures/orbital-atherectomy',
  '/procedures/mitraclip-teer',
  '/procedures/dvt-penumbra-treatment'
);

INSERT INTO seo_metadata (page_path, meta_title, meta_description, keywords, og_image, og_title, og_description, canonical_url, is_indexable, structured_data) VALUES
  (
    '/',
    'Dr. Saurabh Biswas | Cardiologist in Kolkata',
    'Private cardiology practice of Dr. Saurabh Biswas, Consultant Interventional Cardiologist in Kolkata. Coronary angioplasty, pacemakers, TAVI, structural heart care and preventive cardiology — book online.',
    ARRAY['cardiologist kolkata','Dr Saurabh Biswas','interventional cardiologist','angioplasty','heart doctor','cardiac clinic salt lake','book cardiologist online'],
    'https://ik.imagekit.io/saurabhbiswas/assets/landing.png?tr=w-1200,q-80',
    'Dr. Saurabh Biswas | Specialist Cardiologist in Kolkata',
    'Private cardiology practice of Dr. Saurabh Biswas in Kolkata — interventional cardiology, structural heart care, pacing and preventive diagnostics.',
    '/',
    true,
    '{"@context":"https://schema.org","@type":"MedicalWebPage","name":"Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician","description":"Private cardiology practice of Dr. Saurabh Biswas — interventional cardiology, structural heart care, pacing, and preventive diagnostics in Kolkata.","audience":{"@type":"Patient"}}'
  ),
  (
    '/about',
    'About Dr. Saurabh Biswas | Interventional Cardiologist',
    'Portfolio, credentials and experience of Dr. Saurabh Biswas, Consultant Interventional Cardiologist in Kolkata — education, clinical specializations, and cardiac care philosophy.',
    ARRAY['about dr saurabh biswas','cardiologist profile kolkata','interventional cardiologist credentials','heart specialist'],
    'https://ik.imagekit.io/saurabhbiswas/assets/landing.png?tr=w-1200,q-80',
    'About Dr. Saurabh Biswas | Interventional Cardiologist',
    'Credentials and experience of Dr. Saurabh Biswas — interventional cardiology, structural heart care, pacing and preventive diagnostics in Kolkata.',
    '/about',
    true,
    NULL
  ),
  (
    '/gallery',
    'Gallery | Dr. Saurabh Biswas Cardiology',
    'Explore the visual gallery of Dr. Saurabh Biswas cardiology practice — animated procedure visuals, clinic imagery and heart care highlights in Kolkata.',
    ARRAY['cardiology gallery','heart visuals','doctor gallery','cardiac clinic photos'],
    'https://ik.imagekit.io/saurabhbiswas/assets/landing.png?tr=w-1200,q-80',
    'Gallery | Dr. Saurabh Biswas Cardiology',
    'Animated procedure visuals and cardiology imagery from the practice of Dr. Saurabh Biswas in Kolkata.',
    '/gallery',
    true,
    NULL
  ),
  (
    '/book-appointment',
    'Book Appointment | Dr. Saurabh Biswas Cardiology',
    'Book an in-person or video consultation with Dr. Saurabh Biswas, Consultant Interventional Cardiologist in Kolkata. Choose a specialty, pick a slot and confirm in minutes.',
    ARRAY['book cardiologist appointment online','kolkata cardiologist consultation','video consultation heart','appointment booking'],
    'https://ik.imagekit.io/saurabhbiswas/assets/landing.png?tr=w-1200,q-80',
    'Book an Appointment | Dr. Saurabh Biswas',
    'Schedule an in-person or video consultation with Dr. Saurabh Biswas, Consultant Interventional Cardiologist in Kolkata.',
    '/book-appointment',
    true,
    NULL
  ),
  (
    '/procedures/complex-coronary-angioplasty',
    'Complex Coronary Angioplasty | Dr. Saurabh Biswas',
    'Advanced catheter-based PCI with rotational atherectomy, bifurcation stenting and IVUS guidance for severely calcified or multi-vessel coronary disease.',
    ARRAY['complex coronary angioplasty','rotational atherectomy','bifurcation stenting','IVUS guided PCI','angioplasty kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/complex-coronary-angioplasty.gif?tr=w-1200,q-80',
    'Complex Coronary Angioplasty | Dr. Saurabh Biswas',
    'Precision, high-risk coronary revascularization with advanced debulking, imaging guidance and drug-eluting stent implantation.',
    '/procedures/complex-coronary-angioplasty',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Complex Coronary Angioplasty","description":"Advanced catheter-based PCI with rotational atherectomy, bifurcation stenting, and IVUS guidance for severely calcified or multi-vessel disease.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"A catheter is advanced to the coronary arteries, calcified plaque is debulked with rotational atherectomy, and drug-eluting stents are implanted under intravascular ultrasound guidance.","preparation":"Pre-procedure cardiac evaluation, imaging, and informed consent.","followup":"Structured post-procedure review and risk-factor follow-up with Dr. Saurabh Biswas.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/pacemaker-implantation',
    'Pacemaker Implantation (PPI) | Dr. Saurabh Biswas',
    'Permanent pacemaker (PPI) implantation for bradyarrhythmias and conduction blocks using single, dual or MRI-conditional pacing systems.',
    ARRAY['pacemaker implantation','PPI','bradycardia','heart block treatment','pacemaker kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/pacemaker-implantation.gif?tr=w-1200,q-80',
    'Pacemaker Implantation (PPI) | Dr. Saurabh Biswas',
    'A permanent pacing system engineered to restore and maintain a reliable heartbeat.',
    '/procedures/pacemaker-implantation',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Pacemaker Implantation (PPI)","description":"Implantation of a permanent pacemaker to treat bradyarrhythmias and conduction blocks using single, dual, or MRI-conditional pacing systems.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"Pacing leads are placed within the heart chambers and connected to a small generator implanted in a subcutaneous pocket under local anesthesia and fluoroscopic guidance.","preparation":"Pre-procedure cardiac evaluation, ECG, and informed consent.","followup":"Device interrogation and remote monitoring after implantation.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/icd-crtd-implantation',
    'ICD & CRTD Implantation | Dr. Saurabh Biswas',
    'Implantable cardioverter-defibrillator (ICD) and cardiac resynchronization therapy defibrillator (CRTD) implantation for high-risk and failing hearts.',
    ARRAY['ICD implantation','CRTD','cardiac defibrillator','heart failure device','resynchronization therapy'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/icd-crtd-implantation.gif?tr=w-1200,q-80',
    'ICD & CRTD Implantation | Dr. Saurabh Biswas',
    'Protection against sudden cardiac arrest while resynchronizing the failing heart.',
    '/procedures/icd-crtd-implantation',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"ICD & CRTD Implantation","description":"Implantation of a cardioverter-defibrillator (ICD) and cardiac resynchronization therapy defibrillator (CRTD) for high-risk arrhythmia and heart failure patients.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"Leads are positioned in the heart chambers under sedation, connected to the device which monitors for dangerous arrhythmias and delivers therapeutic pacing or shocks.","preparation":"Pre-procedure cardiac evaluation, echocardiography, and informed consent.","followup":"Remote monitoring for early detection of arrhythmic or device events.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/tavi-tavr',
    'TAVI / TAVR Surgery | Dr. Saurabh Biswas',
    'Transcatheter aortic valve implantation (TAVI/TAVR) for severe aortic stenosis — valve replacement through a catheter without open-heart surgery.',
    ARRAY['TAVI','TAVR','aortic valve replacement','aortic stenosis','catheter valve kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/tavi-tavr.gif?tr=w-1200,q-80',
    'TAVI / TAVR Surgery | Dr. Saurabh Biswas',
    'Valve replacement without open-heart surgery via a transfemoral catheter approach.',
    '/procedures/tavi-tavr',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"TAVI / TAVR Surgery","description":"Transcatheter aortic valve implantation (TAVI/TAVR) for severe aortic stenosis using a valve delivered through the catheter.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"A collapsible bioprosthetic valve is delivered through the femoral artery and deployed across the narrowed aortic valve under fluoroscopic and echocardiographic guidance.","preparation":"Pre-procedural CT and echocardiographic sizing, cardiac evaluation, and informed consent.","followup":"Structured post-implant review and long-term valve surveillance.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/asd-vsd-pda-closure',
    'ASD, VSD & PDA Closure | Dr. Saurabh Biswas',
    'Device closure of atrial septal defects (ASD), ventricular septal defects (VSD) and patent ductus arteriosus (PDA) without open surgery.',
    ARRAY['ASD closure','VSD closure','PDA device closure','congenital heart defect','hole in heart treatment'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/asd-vsd-pda-closure.gif?tr=w-1200,q-80',
    'ASD, VSD & PDA Closure | Dr. Saurabh Biswas',
    'Closing abnormal heart openings through a minimally invasive catheter procedure.',
    '/procedures/asd-vsd-pda-closure',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"ASD, VSD & PDA Closure","description":"Device closure of atrial septal defects (ASD), ventricular septal defects (VSD), and patent ductus arteriosus (PDA) without open surgery.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"A closure device is delivered percutaneously through a sheath and deployed across the defect under echocardiographic and angiographic guidance.","preparation":"Echocardiographic and angiographic sizing, cardiac evaluation, and informed consent.","followup":"Follow-up echocardiography to confirm device stability and complete closure.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/radial-coronary-angiography',
    'Radial Coronary Angiography | Dr. Saurabh Biswas',
    'Diagnostic coronary angiography via the radial artery at the wrist — lower bleeding risk, faster recovery and same-day discharge.',
    ARRAY['radial coronary angiography','coronary angiography','wrist access cardiac','rule out blockages','angiogram kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/radial-coronary-angiography.gif?tr=w-1200,q-80',
    'Radial Coronary Angiography | Dr. Saurabh Biswas',
    'Detailed coronary imaging through the wrist — safe, fast and comfortable.',
    '/procedures/radial-coronary-angiography',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Radial Coronary Angiography","description":"Diagnostic coronary angiography performed via the radial artery at the wrist, offering lower bleeding risk and faster recovery.","procedureType":"https://schema.org/MedicalImagingTechnique","bodyLocation":"Heart","howPerformed":"A thin catheter is introduced through the radial artery at the wrist and advanced to the coronary arteries where contrast is injected to image blockages in multiple views.","preparation":"Day-care cardiac evaluation, fasting as advised, and informed consent.","followup":"Prompt discharge with access-site care; results discussed with Dr. Saurabh Biswas.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/rota-ablation-atherectomy',
    'Rota-ablation (Atherectomy) | Dr. Saurabh Biswas',
    'Diamond-tipped rotational atherectomy to safely clear rock-hard, severely calcified arterial blockages that balloons cannot expand.',
    ARRAY['rota-ablation','rotational atherectomy','calcified heart blockages','atherectomy kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/rota-ablation-atherectomy.gif?tr=w-1200,q-80',
    'Rota-ablation (Atherectomy) | Dr. Saurabh Biswas',
    'Diamond-tipped rotational atherectomy for rock-hard, severely calcified blockages.',
    '/procedures/rota-ablation-atherectomy',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Rota-ablation (Atherectomy)","description":"Rotational atherectomy using a high-speed diamond-tipped burr to clear severely calcified arterial plaque.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"A diamond-tipped burr spins at high speed to pulverize calcified plaque into fine particles which pass harmlessly through the bloodstream, then balloon and stents are applied.","preparation":"Pre-procedure cardiac evaluation, imaging, and informed consent.","followup":"Structured post-procedure review with Dr. Saurabh Biswas.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/peripheral-angioplasty',
    'Peripheral Angioplasty | Dr. Saurabh Biswas',
    'Restoring blood flow to the legs to treat severe cramping, heal chronic wounds and prevent limb amputation.',
    ARRAY['peripheral angioplasty','leg artery blockage','claudication treatment','limb preservation','PAD treatment'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/peripheral-angioplasty.gif?tr=w-1200,q-80',
    'Peripheral Angioplasty | Dr. Saurabh Biswas',
    'Restoring blood flow to the legs to relieve cramping and protect the limb.',
    '/procedures/peripheral-angioplasty',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Peripheral Angioplasty","description":"Balloon angioplasty and stenting of leg arteries to treat claudication, rest pain, and non-healing wounds.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Legs","howPerformed":"A balloon and/or stent is advanced through a small access site to reopen narrowed or blocked arteries supplying the legs.","preparation":"Vascular evaluation, imaging, and informed consent.","followup":"Completion angiography and post-procedure review with Dr. Saurabh Biswas.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Vascular"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  ),
  (
    '/procedures/structural-heart-treatment',
    'Structural Heart Treatment | Dr. Saurabh Biswas',
    'Minimally invasive catheter techniques for valve and septal heart disorders that avoid open-heart surgery.',
    ARRAY['structural heart treatment','valve repair','minimally invasive cardiac','structural heart kolkata'],
    'https://ik.imagekit.io/saurabhbiswas/procedures/structural-heart-treatment.gif?tr=w-1200,q-80',
    'Structural Heart Treatment | Dr. Saurabh Biswas',
    'Minimally invasive catheter techniques that avoid open-heart surgery.',
    '/procedures/structural-heart-treatment',
    true,
    '{"@context":"https://schema.org","@type":"MedicalProcedure","name":"Structural Heart Treatment","description":"Catheter-based techniques to correct valve and septal heart disorders without opening the chest.","procedureType":"https://schema.org/SurgicalProcedure","bodyLocation":"Heart","howPerformed":"Miniature devices are delivered through catheters and deployed at the target valve or septal defect under advanced 3D imaging guidance.","preparation":"Cardiac evaluation, advanced 3D echocardiography, heart-team review, and informed consent.","followup":"Structured follow-up imaging and review with Dr. Saurabh Biswas.","relevantSpecialty":{"@type":"MedicalSpecialty","name":"Cardiological"},"performer":{"@type":"Physician","name":"Dr. Saurabh Biswas","jobTitle":"Consultant Interventional Cardiologist"}}'
  )
ON CONFLICT (page_path) DO UPDATE SET
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  keywords = EXCLUDED.keywords,
  og_image = EXCLUDED.og_image,
  og_title = EXCLUDED.og_title,
  og_description = EXCLUDED.og_description,
  canonical_url = EXCLUDED.canonical_url,
  is_indexable = EXCLUDED.is_indexable,
  structured_data = EXCLUDED.structured_data,
  updated_at = NOW();