export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface CredentialItem {
  value: string;
  label: string;
  sublabel?: string;
  logoUrl?: string;
}

export interface TestimonialItem {
  quote: string;
  patientName: string;
  condition: string;
  stars: number;
  consentNote: string;
}

export interface ArticleItem {
  num: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface AnatomyPhase {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const siteData = {
  doctor: {
    name: 'Dr. Saurabh Biswas',
    title: 'Consultant Interventional Cardiologist',
    subtitle: 'Specialist in Coronary Interventions & Structural Heart Care',
    bioShort:
      'Dr. Saurabh Biswas is a distinguished interventional cardiologist with over 15 years of clinical excellence. He combines cutting-edge catheter interventions with a patient-first approach to restore cardiac performance and long-term wellness.',
    bioLong:
      'Dr. Saurabh Biswas is a recognized leader in interventional cardiology. Holding a DM in Cardiology as a gold medalist, he completed advanced fellowships in complex coronary therapeutics and structural heart repair. He has successfully guided thousands of patients through advanced diagnostics and customized treatment plans, combining clinical mastery with genuine human empathy.',
    address: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake, Kolkata 700091',
    phone: '+91 7015731540',
    email: 'doctors.beyond.medicine.india@gmail.com',
    consultationFee: 1500,
    workingHours: [
      { days: 'Monday – Friday', hours: '09:00 AM – 05:00 PM' },
      { days: 'Saturday', hours: '09:00 AM – 01:00 PM' },
      { days: 'Sunday', hours: 'Clinic Closed' },
    ],
    social_links: {
      linkedin: 'https://linkedin.com/in/dr-saurabh-biswas',
      twitter: 'https://twitter.com/dr_saurabh_biswas',
      instagram: 'https://instagram.com/dr_saurabh_biswas',
    },
  },

  navigation: [
    { name: 'Home', href: '/#' },
    { name: 'About', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Who We Help', href: '/#who-help-heading' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' },
  ],

  treatments: [
    { name: 'Complex Coronary Angioplasty', href: '/procedures/complex-coronary-angioplasty' },
    { name: 'Pacemaker Implantation (PPI)', href: '/procedures/pacemaker-implantation' },
    { name: 'ICD & CRTD Implantation', href: '/procedures/icd-crtd-implantation' },
    { name: 'TAVI / TAVR Surgery', href: '/procedures/tavi-tavr' },
    { name: 'ASD, VSD & PDA Closure', href: '/procedures/asd-vsd-pda-closure' },
    { name: 'Radial Coronary Angiography', href: '/procedures/radial-coronary-angiography' },
  ],

  treatmentGroups: [
    {
      category: 'Device Implantation',
      items: [
        { name: 'Pacemaker Implantation (PPI)', href: '/procedures/pacemaker-implantation' },
        { name: 'ICD & CRTD Implants', href: '/procedures/icd-crtd-implantation' },
      ],
    },
    {
      category: 'Structural Heart Diseases',
      items: [
        { name: 'Structural Heart Care', href: '/procedures/structural-heart-treatment' },
        { name: 'TAVI / TAVR Surgery', href: '/procedures/tavi-tavr' },
        { name: 'Device Closure', href: '/procedures/asd-vsd-pda-closure' },
        { name: 'MitraClip (TEER)', href: '/procedures/mitraclip-teer' },
      ],
    },
    {
      category: 'Interventional Cardiology',
      items: [
        { name: 'Complex Coronary Angioplasty', href: '/procedures/complex-coronary-angioplasty' },
        { name: 'Coronary & Radial Angiography', href: '/procedures/radial-coronary-angiography' },
        { name: 'Rota-ablation (Atherectomy)', href: '/procedures/rota-ablation-atherectomy' },
        { name: 'Orbital Atherectomy', href: '/procedures/orbital-atherectomy' },
      ],
    },
    {
      category: 'Vascular Intervention',
      items: [
        { name: 'Peripheral Angioplasty', href: '/procedures/peripheral-angioplasty' },
        { name: 'DVT & Penumbra Treatment', href: '/procedures/dvt-penumbra-treatment' },
      ],
    },
  ],

  services: [
    {
      id: 'srv-1',
      title: 'Arrhythmia Diagnosis',
      category: 'CONDUCTION CARE',
      description:
        'Comprehensive cardiac electrophysiology studies mapping sinus rhythm irregularities and conduction pathways.',
      image: '/assets/image (1).webp',
    },
    {
      id: 'srv-2',
      title: 'Coronary Artery Disease',
      category: 'INTERVENTION',
      description:
        'Advanced catheter-based coronary angioplasty (PCI) restoring myocardial perfusion through precision stents.',
      image: '/assets/image (2).webp',
    },
    {
      id: 'srv-3',
      title: 'Heart Failure Therapy',
      category: 'CHRONIC CARE',
      description:
        'Pharmacological optimization and cardiac resynchronization therapy (CRT) targeting improved ejection fractions.',
      image: '/assets/image (3).webp',
    },
    {
      id: 'srv-4',
      title: 'Hypertension Control',
      category: 'PREVENTIVE',
      description:
        'Strategic arterial pressure regulation plans reducing long-term cardiovascular risks and endothelial stress.',
      image: '/assets/image (5).webp',
    },
    {
      id: 'srv-5',
      title: 'Valve Disorders',
      category: 'STRUCTURAL',
      description:
        'Hemodynamic assessment of valvular stenosis and regurgitation utilizing high-definition echocardiography.',
      image: '/assets/image (1).webp',
    },
    {
      id: 'srv-6',
      title: 'Preventive Cardiology',
      category: 'VASCULAR PROFILING',
      description:
        'Early plaque screening, lipid panel diagnostics, and lifestyle intervention protocols protecting cardiovascular health.',
      image: '/assets/image (2).webp',
    },
  ] as ServiceItem[],

  specialtiesCloud: [
    { name: 'Hypertension Control', anchor: '#services' },
    { name: 'Arrhythmia Management', anchor: '#services' },
    { name: 'Post-Cardiac Surgery Care', anchor: '#services' },
    { name: 'Preventive Screening', anchor: '#services' },
    { name: 'Coronary Angioplasty (PCI)', anchor: '#services' },
    { name: 'Valvular Heart Disease', anchor: '#services' },
    { name: 'Heart Failure Optimization', anchor: '#services' },
    { name: 'Advanced Lipidology', anchor: '#services' },
    { name: 'Pacemaker & ICD Implants', anchor: '#services' },
  ],

  bookingSteps: [
    {
      number: '01',
      title: 'Consultation Request',
      description: 'Submit your request online or request a callback regarding symptoms.',
    },
    {
      number: '02',
      title: 'Specialty & Slot Selection',
      description: 'Select your cardiac care path and browse live calendar openings.',
    },
    {
      number: '03',
      title: 'Patient Details',
      description: 'Fill out secure patient intake profiles and list historical diagnostics.',
    },
    {
      number: '04',
      title: 'Confirmation',
      description: 'Instantly lock the selected slot to prevent double-booking checkout conflicts.',
    },
    {
      number: '05',
      title: 'In-Clinic Visit',
      description:
        'Arrive at the medical plaza for direct diagnostic testing and physician evaluation.',
    },
    {
      number: '06',
      title: 'Follow-Up Care',
      description: 'Establish patient portal access for structured reports sharing and monitoring.',
    },
  ] as ProcessStep[],

  credentials: [
    {
      value: 'Board Certified',
      label: 'Interventional Cardiology',
      sublabel: 'National Board of Examinations',
      logoUrl: 'board',
    },
    {
      value: 'Gold Medalist',
      label: 'DM in Cardiology',
      sublabel: 'Distinguished Academic Honors',
      logoUrl: 'medal',
    },
    {
      value: 'FSCAI Fellow',
      label: 'Society for Cardiac Angiography',
      sublabel: 'USA Cardiology Board member',
      logoUrl: 'fellow',
    },
    {
      value: 'CSI Member',
      label: 'Cardiological Society of India',
      sublabel: 'Active Research Contributor',
      logoUrl: 'member',
    },
  ] as CredentialItem[],

  testimonials: [
    {
      quote:
        "Under Dr. Biswas's care, I received a drug-eluting stent for an 85% blockage. The guidance, explanation of the anatomical frames, and the smooth procedure restored my health completely. I'm back to my morning jogs without any chest constriction.",
      patientName: 'A. K. Mukherjee',
      condition: 'Post-Angioplasty Patient',
      stars: 5,
      consentNote: 'Consent obtained for public display.',
    },
    {
      quote:
        'Dr. Saurabh took the time to explain my pacemaker options. The consultation was 45 minutes of complete face-to-face attention. He answered every question my family had. A truly empathetic physician.',
      patientName: 'S. Dev',
      condition: 'Pacemaker Implantation Patient',
      stars: 5,
      consentNote: 'Consent obtained for public display.',
    },
    {
      quote:
        'His preventative profiling caught my hyperlipidemia before it led to vascular complications. With specialized lipid-lowering protocols, my plaque risk factors have dramatically regressed.',
      patientName: 'Dr. P. Sen',
      condition: 'Preventative Cardiac Care Patient',
      stars: 5,
      consentNote: 'Consent obtained for public display.',
    },
  ] as TestimonialItem[],

  articles: [
    {
      num: '01',
      category: 'CLINICAL INSIGHTS',
      title: 'Understanding Coronary Plaque: How Stents Restore Perfusion',
      date: 'August 18, 2026',
      readTime: '5 Min Read',
      excerpt:
        'An anatomical breakdown of atherosclerosis, plaque deposits, and the precise mechanical action of drug-eluting stents in clinical cardiology.',
      image: '/assets/image (1).webp',
    },
    {
      num: '02',
      category: 'PREVENTATIVE GUIDE',
      title: 'The Cardio-Diabetic Axis: Managing Lipid & Glycemic Risk',
      date: 'July 24, 2026',
      readTime: '8 Min Read',
      excerpt:
        'How diabetes accelerates vascular plaque buildup, and the modern pharmacological tools used to protect myocardial tissues early.',
      image: '/assets/image (5).webp',
    },
    {
      num: '03',
      category: 'PATIENT GUIDE',
      title: 'Living with a Permanent Pacemaker: Conduction Conundrums',
      date: 'June 08, 2026',
      readTime: '6 Min Read',
      excerpt:
        'A practical clinical overview answering common patient questions regarding electromagnet safety, diagnostics, and recovery guides.',
      image: '/assets/image (3).webp',
    },
  ] as ArticleItem[],

  anatomyPhases: [
    {
      tag: '01 / COMPLETE HEART',
      title: 'Systemic Circulatory Foundation',
      subtitle: 'The intact myocardium and chambers.',
      description:
        'The heart acts as a dual-pump engine driving systemic perfusion. It circulates approximately 5 liters of blood per minute, supplying oxygenated blood to vital organs.',
      tags: ['Myocardium', 'Pericardium', 'Cardiac Output'],
    },
    {
      tag: '02 / ANATOMICAL REVEAL',
      title: 'Exploring Myocardial Chambers',
      subtitle: 'Outer walls dissecting to reveal inner atria and ventricles.',
      description:
        'Outer walls open to isolate the four internal chambers. Deoxygenated blood returns to the right atrium and ventricle, while oxygenated blood departs from the left.',
      tags: ['Atria', 'Ventricles', 'Septum'],
    },
    {
      tag: '03 / CHAMBERS SEPARATE',
      title: 'Mitral and Tricuspid Motility',
      subtitle: 'Atria and ventricles separate to reveal the fibrous skeleton.',
      description:
        'As myocardial sections separate, the fibrous skeleton and conduction pathways become visible. These pathways regulate systemic heart rates and electromechanical synchronization.',
      tags: ['Conduction System', 'SA Node', 'Fibrous Ring'],
    },
    {
      tag: '04 / VALVES & VESSELS',
      title: 'Exploded Valvular Geometry',
      subtitle: 'Valves detach to illustrate flow mechanics.',
      description:
        'Dissection highlights the four passive heart valves: Mitral, Aortic, Tricuspid, and Pulmonary. These gates ensure unidirectional flow, preventing regurgitation under systolic stress.',
      tags: ['Aortic Valve', 'Mitral Valve', 'Regurgitation Gradient'],
    },
  ] as AnatomyPhase[],
};
