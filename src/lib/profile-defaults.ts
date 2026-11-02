import type { EducationEntry, ExperienceEntry, SpecializationEntry, LanguageEntry } from '@/types';

export interface DoctorProfileData {
  name: string;
  specialization: string;
  title: string;
  tagline: string;
  location: string;
  biography: string;
  qualifications: string[];
  skills: string[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  specializations: SpecializationEntry[];
  languages: LanguageEntry[];
  experience_years: number;
  consultation_fee: number;
  profile_image: string | null;
  clinic_address: string;
  clinic_lat: number | null;
  clinic_lng: number | null;
  contact_details: { phone: string; email: string; address: string };
  social_links: { linkedin?: string; facebook?: string; instagram?: string; youtube?: string };
}

// --- Default CV data for Dr. Saurabh Biswas ---
// Source: "Saurabh Biswas Latest Resume CV 2026.pdf"
// Used as the pre-fill for the admin Profile editor and as the fallback
// for the public About page until admin edits are saved to the database.

export const CV_DEFAULTS: {
  name: string;
  title: string;
  specialization: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  photo: string;
  bio: string;
  education: EducationEntry[];
  qualifications: string[];
  skills: string[];
  experience: ExperienceEntry[];
  specializations: SpecializationEntry[];
  languages: LanguageEntry[];
} = {
  name: 'Dr. Saurabh Biswas',
  title: 'Consultant Interventional Cardiologist',
  specialization: 'Consultant Interventional Cardiologist',
  tagline:
    'Interventional cardiologist focused on patient-centered care for coronary artery disease, valvular heart disease, and structural heart defects.',
  location: 'Chandigarh, India',
  email: 'dr.saurabhbiswas@gmail.com',
  phone: '+91 70157 31540',
  photo: '/assets/Saurabh_Biswas.jpeg',
  bio: 'Highly skilled and dedicated interventional cardiologist with a strong focus on patient-centered care. Proficient in diagnosing and treating complex cardiovascular conditions, including coronary artery disease, valvular heart disease, and structural heart defects. A collaborative team player with excellent communication skills, committed to delivering optimal patient outcomes through evidence-based practice and continuous professional development. Over 5 years of experience in diagnosing, treating, and managing cardiovascular conditions, proficient in advanced procedures including cardiac catheterization, angioplasty, pacemakers, AICD and CRTD.',
  education: [
    {
      degree: 'DrNB – Cardiology (Doctorate of National Board)',
      school: 'PT. B.D. Sharma, PGIMS, Rohtak, Haryana',
      period: '2023',
      detail:
        'Coursework in interventional cardiology, cardiac catheterisation, PPI, ICD implantation and non-invasive cardiology.',
      research:
        'Research paper: Percutaneous removal of embolized guide wire using improvised self devised loop snare. Thesis: Study of Vitamin-D levels in young adults with STEMI.',
    },
    {
      degree: 'MD – General Medicine',
      school: 'B.J. Medical College, Ahmedabad, Gujarat',
      period: '2020',
      detail:
        'Coursework in ICU care, critical care, and emergency medical care. Dissertation: Study of MDR Pathogen in Ventilator Associated Pneumonia.',
    },
    {
      degree: 'MBBS',
      school: 'Maharaja Agrasen Medical College, Hisar, Haryana',
      period: '2016',
      detail: 'Undergraduate medicine.',
    },
  ],
  qualifications: [
    'Doctorate of National Board (DrNB) — Cardiology',
    'MD — General Medicine',
    'MBBS',
    'Interventional Cardiology — CAG, PTCA, Complex PCI',
    'Cardiac Pacing, AICD & CRTD Implantation',
  ],
  skills: [
    'Cardiovascular Diagnosis & Treatment',
    'Diagnostic Test Interpretation',
    'Cardiac Catheterization',
    'CAG, PTCA, Complex PCI',
    'Pacemaker Implantation',
    'ICD / AICD Implantation',
    'Echocardiography',
    'Electrophysiology',
    'Stress Testing',
    'Multidisciplinary Collaboration',
    'Patient Education & Counselling',
    'Emergency Procedures',
  ],
  experience: [
    {
      role: 'Incharge & Consultant Cardiologist',
      org: 'Yashoda Superspeciality Hospital and Cancer Institute, Sanjay Nagar, Ghaziabad (330 beds)',
      period: 'June 2025 – Present',
    },
    {
      role: 'Incharge & Consultant Cardiologist',
      org: 'Eden Critical Care Hospital, Chandigarh',
      period: 'Feb 2025 – May 2025',
    },
    {
      role: 'Associate Consultant Cardiologist',
      org: 'Mata Chanan Devi Superspeciality Hospital, Janakpuri, New Delhi (300 beds)',
      period: 'Oct 2024 – Jan 2025',
    },
    {
      role: 'Associate Consultant Cardiologist',
      org: 'Maharaja Agrasen Multispeciality Hospital, Punjabi Bagh, New Delhi (400 beds)',
      period: 'May 2024 – Sep 2024',
    },
    {
      role: 'Senior Resident — Cardiology',
      org: 'PGIMS, Rohtak, Haryana',
      period: 'Dec 2020 – Mar 2024',
    },
    {
      role: 'Internal Medicine Physician (MD General Medicine)',
      org: 'B.J. Medical College, Ahmedabad, Gujarat',
      period: 'May 2017 – Oct 2020',
    },
  ],
  specializations: [
    {
      title: 'Coronary Interventions',
      desc: 'CAG, PTCA, and complex PCI including bifurcation PCI, LMCA PCI, rotablation, and IVL PCI.',
    },
    {
      title: 'Cardiac Pacing & Devices',
      desc: 'Pacemaker implantation, ICD/AICD and CRTD implantation for conduction and rhythm disorders.',
    },
    {
      title: 'Valvular & Structural Heart Care',
      desc: 'Diagnosis and management of valvular heart disease and structural heart defects.',
    },
    {
      title: 'Diagnostics & Non-Invasive Cardiology',
      desc: 'Echocardiography, cardiac catheterization, electrophysiology, and stress testing.',
    },
  ],
  languages: [
    { name: 'Hindi', level: 'First Language' },
    { name: 'Gujarati', level: 'Upper Intermediate' },
    { name: 'English', level: 'Proficient' },
    { name: 'Bengali', level: 'Intermediate' },
    { name: 'Punjabi', level: 'Intermediate' },
  ],
};

// Build a full DoctorProfile-shaped plain object using CV defaults (no id/updated_at).
export function buildDefaultProfile(): DoctorProfileData {
  return {
    name: CV_DEFAULTS.name,
    specialization: CV_DEFAULTS.specialization,
    title: CV_DEFAULTS.title,
    tagline: CV_DEFAULTS.tagline,
    location: CV_DEFAULTS.location,
    biography: CV_DEFAULTS.bio,
    qualifications: [...CV_DEFAULTS.qualifications],
    skills: [...CV_DEFAULTS.skills],
    education: CV_DEFAULTS.education.map((e) => ({ ...e })),
    experience: CV_DEFAULTS.experience.map((e) => ({ ...e })),
    specializations: CV_DEFAULTS.specializations.map((s) => ({ ...s })),
    languages: CV_DEFAULTS.languages.map((l) => ({ ...l })),
    experience_years: 5,
    consultation_fee: 0,
    profile_image: CV_DEFAULTS.photo,
    contact_details: {
      phone: CV_DEFAULTS.phone,
      email: CV_DEFAULTS.email,
      address: CV_DEFAULTS.location,
    },
    clinic_address: '',
    clinic_lat: null,
    clinic_lng: null,
    social_links: {},
  };
}
