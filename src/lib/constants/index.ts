import { IMAGES } from '@/lib/imagekit';
export const APPOINTMENT_TYPES = [
  {
    value: 'in-person',
    label: 'In-Person Consultation',
    description: 'Visit the clinic for a face-to-face consultation',
    duration: 30,
  },
  {
    value: 'video',
    label: 'Video Consultation',
    description: 'Secure video call from the comfort of your home',
    duration: 30,
  },
  {
    value: 'follow-up',
    label: 'Follow-up Consultation',
    description: 'Follow-up for existing treatment plan',
    duration: 20,
  },
] as const;

export const APPOINTMENT_STATUS = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'confirmed', label: 'Confirmed', color: 'success' },
  { value: 'rescheduled', label: 'Rescheduled', color: 'info' },
  { value: 'completed', label: 'Completed', color: 'primary' },
  { value: 'cancelled', label: 'Cancelled', color: 'error' },
] as const;

export const CASE_STUDY_CATEGORIES = [
  'Cardiology',
  'Medical Devices',
  'Surgical Visualization',
  'Pharmaceutical',
  'Anatomy',
  'Patient Education',
] as const;

export const DAYS_OF_WEEK = [
  { value: 0, label: 'Sunday', short: 'Sun' },
  { value: 1, label: 'Monday', short: 'Mon' },
  { value: 2, label: 'Tuesday', short: 'Tue' },
  { value: 3, label: 'Wednesday', short: 'Wed' },
  { value: 4, label: 'Thursday', short: 'Thu' },
  { value: 5, label: 'Friday', short: 'Fri' },
  { value: 6, label: 'Saturday', short: 'Sat' },
] as const;

export const SEO_DEFAULTS = {
  siteName: 'Dr. Saurabh Biswas Cardiology',
  defaultTitle: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
  defaultDescription:
    'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
  defaultImage: IMAGES.landing,
  twitterHandle: '@dr_saurabh_biswas',
};

export const ANIMATION_CONFIG = {
  reducedMotion: false,
  lenis: {
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  },
  gsap: {
    defaultEase: 'power2.out',
    defaultDuration: 0.8,
  },
  framer: {
    defaultTransition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    stagger: 0.08,
  },
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
  toast: 600,
};

export const STORAGE_BUCKETS = {
  caseStudies: 'case-studies',
  doctorProfile: 'doctor-profile',
  siteAssets: 'site-assets',
  documents: 'documents',
} as const;

export const REVALIDATE_TAGS = {
  doctorProfile: 'doctor-profile',
  appointments: 'appointments',
  availability: 'availability',
  caseStudies: 'case-studies',
  siteSettings: 'site-settings',
  seo: 'seo',
} as const;
