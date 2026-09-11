import type {
  DoctorProfile,
  Appointment,
  Availability,
  BlockedDate,
  CaseStudy,
  SiteSetting,
  SEOMetadata,
} from '@/types';

export const mockDoctorProfile: DoctorProfile = {
  id: '1',
  name: 'Dr. Saurabh Biswas',
  specialization: 'Consultant Interventional Cardiologist',
  biography:
    'Dr. Saurabh Biswas is a distinguished consultant interventional cardiologist with over 15 years of clinical excellence, specializing in complex coronary angioplasties, cardiac pacing, structural valvular interventions, and preventive cardiac healthcare. Recognized for his patient-first approach, Dr. Biswas has successfully guided thousands of patients through advanced diagnostics and personalized treatment plans, combining clinical mastery with genuine human empathy.',
  qualifications: [
    'MD, DM - Cardiology (Gold Medalist)',
    'Fellowship in Interventional Cardiology (FSCAI)',
    'Consultant Interventional Cardiologist & Physician',
    'Board Certified - Cardiovascular Medicine',
    'Member of the Cardiological Society of India (CSI)',
  ],
  experience_years: 15,
  consultation_fee: 1500.0,
  profile_image: '/assets/Dissected_human_heart_anatomy_model_202608252134.jpeg',
  contact_details: {
    phone: '+91 98300 12345',
    email: 'appointments@drbiswascardiology.com',
    address: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake, Kolkata 700091',
  },
  clinic_address: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake, Kolkata 700091',
  social_links: {
    linkedin: 'https://linkedin.com/in/dr-saurabh-biswas',
    twitter: 'https://twitter.com/dr_saurabh_biswas',
    instagram: 'https://instagram.com/dr_saurabh_biswas',
  },
  updated_at: new Date().toISOString(),
};

export const mockAvailability: Availability[] = [
  {
    id: '1',
    day_of_week: 1,
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    day_of_week: 2,
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    day_of_week: 3,
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    day_of_week: 4,
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    day_of_week: 5,
    start_time: '09:00',
    end_time: '16:00',
    slot_duration: 30,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export const mockBlockedDates: BlockedDate[] = [
  {
    id: '1',
    date: '2025-12-25',
    reason: 'Christmas Holiday',
    created_at: new Date().toISOString(),
  },
  { id: '2', date: '2025-01-01', reason: 'New Year Holiday', created_at: new Date().toISOString() },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    patient_name: 'John Smith',
    patient_email: 'john.smith@email.com',
    patient_phone: '+1 (555) 111-2222',
    appointment_type: 'in-person',
    appointment_date: '2025-01-15',
    appointment_time: '10:00',
    status: 'confirmed',
    reason: 'Chest pain evaluation',
    notes: null,
    booking_reference: 'NBM-A1B2C3D4',
    created_at: '2025-01-10T10:00:00Z',
    updated_at: '2025-01-10T10:00:00Z',
  },
  {
    id: 'apt-2',
    patient_name: 'Maria Garcia',
    patient_email: 'maria.garcia@email.com',
    patient_phone: '+1 (555) 333-4444',
    appointment_type: 'video',
    appointment_date: '2025-01-16',
    appointment_time: '14:30',
    status: 'pending',
    reason: 'Follow-up for hypertension',
    notes: null,
    booking_reference: 'NBM-E5F6G7H8',
    created_at: '2025-01-11T14:00:00Z',
    updated_at: '2025-01-11T14:00:00Z',
  },
  {
    id: 'apt-3',
    patient_name: 'Robert Johnson',
    patient_email: 'robert.j@email.com',
    patient_phone: '+1 (555) 555-6666',
    appointment_type: 'follow-up',
    appointment_date: '2025-01-17',
    appointment_time: '11:00',
    status: 'completed',
    reason: 'Post-TAVR checkup',
    notes: 'Patient doing well, no complications',
    booking_reference: 'NBM-I9J0K1L2',
    created_at: '2025-01-05T09:00:00Z',
    updated_at: '2025-01-17T11:30:00Z',
  },
];

export const mockCaseStudies: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Coronary Stent Deployment Visualization',
    slug: 'coronary-stent-deployment',
    category: 'Medical Devices',
    description:
      'Comprehensive 3D animation demonstrating the deployment of a drug-eluting coronary stent, including vessel preparation, stent delivery, expansion, and apposition. Created for FDA submission and physician training.',
    short_description: '3D visualization of drug-eluting stent deployment in coronary artery',
    image: '/assets/image (1).webp',
    video: '/assets/video (2).mp4',
    content: {
      blocks: [
        {
          type: 'text',
          content: {
            text: 'This project involved creating a scientifically accurate 3D animation of coronary stent deployment for a major medical device manufacturer. The animation needed to show the complete procedure from vascular access through final stent apposition.',
          },
        },
        {
          type: 'stats',
          content: {
            items: [
              { value: '45 sec', label: 'Avg. Deploy Time' },
              { value: '98%', label: 'Apposition Rate' },
              { value: '2.5M', label: 'Views' },
            ],
          },
        },
        {
          type: 'text',
          content: {
            text: 'The animation was validated by interventional cardiologists and used in FDA 510(k) submission, physician training programs, and patient education materials.',
          },
        },
      ],
    },
    meta_title: 'Coronary Stent Deployment | Medical Device Animation',
    meta_description:
      '3D animation of coronary stent deployment for FDA submission and physician training',
    og_image: '/assets/image (1).webp',
    published: true,
    published_at: '2024-06-15T00:00:00Z',
    created_at: '2024-06-01T00:00:00Z',
    updated_at: '2024-06-15T00:00:00Z',
  },
  {
    id: 'cs-2',
    title: 'Heart Failure Pathophysiology Animation',
    slug: 'heart-failure-pathophysiology',
    category: 'Cardiology',
    description:
      'Detailed animation showing the mechanisms of systolic and diastolic heart failure, including cellular calcium handling, frank-starling mechanism, and neurohormonal compensation. Used in medical education and patient communication.',
    short_description: 'Animation showing pathophysiology of systolic and diastolic heart failure',
    image: '/assets/image (2).webp',
    video: '/assets/video (2).mp4',
    content: {
      blocks: [
        {
          type: 'text',
          content: {
            text: 'This educational animation illustrates the complex pathophysiology of heart failure at cellular and systemic levels.',
          },
        },
        {
          type: 'stats',
          content: {
            items: [
              { value: '12 min', label: 'Duration' },
              { value: '50+', label: 'Institutions' },
              { value: '15K', label: 'Students' },
            ],
          },
        },
        {
          type: 'quote',
          content: {
            text: 'The most accurate heart failure visualization we have seen.',
            author: 'Dr. Michael Roberts, Cardiology Professor',
          },
        },
      ],
    },
    meta_title: 'Heart Failure Animation | Medical Education',
    meta_description:
      'Educational animation of heart failure pathophysiology for medical students and physicians',
    og_image: '/assets/image (2).webp',
    published: true,
    published_at: '2024-05-20T00:00:00Z',
    created_at: '2024-05-01T00:00:00Z',
    updated_at: '2024-05-20T00:00:00Z',
  },
  {
    id: 'cs-3',
    title: 'TAVR Procedure Step-by-Step',
    slug: 'tavr-procedure',
    category: 'Surgical Visualization',
    description:
      'Complete transcatheter aortic valve replacement procedure from vascular access to valve deployment and post-procedure assessment. Includes complications management and valve sizing considerations.',
    short_description: 'Step-by-step transcatheter aortic valve replacement procedure',
    image: '/assets/image (3).webp',
    video: '/assets/video (2).mp4',
    content: {
      blocks: [
        {
          type: 'text',
          content: {
            text: 'This comprehensive surgical visualization covers the entire TAVR procedure workflow.',
          },
        },
        {
          type: 'stats',
          content: {
            items: [
              { value: '18 min', label: 'Duration' },
              { value: '30+', label: 'Steps' },
              { value: 'FDA', label: 'Cleared' },
            ],
          },
        },
      ],
    },
    meta_title: 'TAVR Procedure Visualization | Surgical Animation',
    meta_description:
      'Step-by-step TAVR procedure animation for surgical training and device marketing',
    og_image: '/assets/image (3).webp',
    published: true,
    published_at: '2024-04-10T00:00:00Z',
    created_at: '2024-03-15T00:00:00Z',
    updated_at: '2024-04-10T00:00:00Z',
  },
  {
    id: 'cs-4',
    title: 'Cardiac Electrophysiology & Arrhythmias',
    slug: 'cardiac-electrophysiology',
    category: 'Cardiology',
    description:
      'Interactive visualization of the cardiac conduction system, action potentials, and mechanisms of common arrhythmias including atrial fibrillation, ventricular tachycardia, and AV nodal reentrant tachycardia.',
    short_description: 'Visualization of cardiac conduction system and arrhythmia mechanisms',
    image: '/assets/image (4).webp',
    video: null,
    content: {
      blocks: [
        {
          type: 'text',
          content: {
            text: 'This interactive module allows users to explore cardiac electrophysiology in 3D.',
          },
        },
      ],
    },
    meta_title: 'Cardiac Electrophysiology | Interactive 3D Model',
    meta_description:
      'Interactive 3D visualization of cardiac conduction system and arrhythmia mechanisms',
    og_image: '/assets/image (4).webp',
    published: true,
    published_at: '2024-03-05T00:00:00Z',
    created_at: '2024-02-01T00:00:00Z',
    updated_at: '2024-03-05T00:00:00Z',
  },
  {
    id: 'cs-5',
    title: 'Pacemaker Implantation Technique',
    slug: 'pacemaker-implantation',
    category: 'Medical Devices',
    description:
      'Detailed animation of dual-chamber pacemaker implantation including venous access, lead positioning, threshold testing, and device programming. Covers both transvenous and leadless approaches.',
    short_description: 'Dual-chamber pacemaker implantation technique and device function',
    image: '/assets/image (5).webp',
    video: null,
    content: {
      blocks: [
        {
          type: 'text',
          content: { text: 'Comprehensive pacemaker implantation animation for device training.' },
        },
      ],
    },
    meta_title: 'Pacemaker Implantation | Device Training Animation',
    meta_description: 'Dual-chamber pacemaker implantation animation for physician training',
    og_image: '/assets/image (5).webp',
    published: true,
    published_at: '2024-02-14T00:00:00Z',
    created_at: '2024-01-20T00:00:00Z',
    updated_at: '2024-02-14T00:00:00Z',
  },
  {
    id: 'cs-6',
    title: 'Atrial Fibrillation Patient Education',
    slug: 'atrial-fibrillation-patient-education',
    category: 'Patient Education',
    description:
      'Accessible animation explaining atrial fibrillation causes, symptoms, stroke risk, and treatment options including rate control, rhythm control, and anticoagulation. Designed for patient consent and shared decision-making.',
    short_description: 'Animated explanation of atrial fibrillation for patient understanding',
    image: '/assets/image (6).webp',
    video: null,
    content: {
      blocks: [
        {
          type: 'text',
          content: {
            text: 'Patient-friendly animation for shared decision-making in AFib management.',
          },
        },
      ],
    },
    meta_title: 'Atrial Fibrillation Patient Education | Nanobot Medical',
    meta_description:
      'Patient-friendly animation explaining atrial fibrillation causes, symptoms, and treatments',
    og_image: '/assets/image (6).webp',
    published: true,
    published_at: '2024-01-30T00:00:00Z',
    created_at: '2024-01-10T00:00:00Z',
    updated_at: '2024-01-30T00:00:00Z',
  },
];

export const mockSiteSettings: Record<string, SiteSetting> = {
  site_name: {
    id: '1',
    setting_key: 'site_name',
    setting_value: 'Nanobot Medical',
    updated_at: new Date().toISOString(),
  },
  site_tagline: {
    id: '2',
    setting_key: 'site_tagline',
    setting_value: 'Visualizing the Heart. Explaining What Matters.',
    updated_at: new Date().toISOString(),
  },
  contact_email: {
    id: '3',
    setting_key: 'contact_email',
    setting_value: 'appointments@nanobotmedical.com',
    updated_at: new Date().toISOString(),
  },
  contact_phone: {
    id: '4',
    setting_key: 'contact_phone',
    setting_value: '+1 (555) 123-4567',
    updated_at: new Date().toISOString(),
  },
  clinic_address: {
    id: '5',
    setting_key: 'clinic_address',
    setting_value:
      'Nanobot Medical Cardiology Center, 123 Heart Health Blvd, Medical District, NYC 10001',
    updated_at: new Date().toISOString(),
  },
  social_links: {
    id: '6',
    setting_key: 'social_links',
    setting_value: {
      linkedin: 'https://linkedin.com/company/nanobotmedical',
      twitter: 'https://twitter.com/nanobotmedical',
      instagram: 'https://instagram.com/nanobotmedical',
    },
    updated_at: new Date().toISOString(),
  },
  booking_enabled: {
    id: '7',
    setting_key: 'booking_enabled',
    setting_value: true,
    updated_at: new Date().toISOString(),
  },
  video_consultation_enabled: {
    id: '8',
    setting_key: 'video_consultation_enabled',
    setting_value: true,
    updated_at: new Date().toISOString(),
  },
};

export const mockSEOMetadata: Record<string, SEOMetadata> = {
  '/': {
    id: '1',
    page_path: '/',
    meta_title: 'Cardiology Medical Animation Studio | Nanobot Medical',
    meta_description:
      'Premier medical animation studio specializing in cardiology visualizations, surgical procedures, and medical device animations for healthcare communication.',
    keywords: ['cardiology', 'medical animation', 'heart visualization', 'medical studio'],
    og_image: '/assets/og-default.webp',
    og_title: null,
    og_description: null,
    canonical_url: '/',
    is_indexable: true,
    structured_data: null,
    updated_at: new Date().toISOString(),
  },
  '/cardiology': {
    id: '2',
    page_path: '/cardiology',
    meta_title: 'Cardiology Medical Animation Services | Nanobot Medical',
    meta_description:
      'Specialized cardiology medical animations covering cardiovascular diseases, heart anatomy, surgical procedures, interventional cardiology, and medical device visualizations.',
    keywords: ['cardiology animation', 'heart anatomy', 'cardiovascular', 'medical device'],
    og_image: '/assets/og-cardiology.webp',
    og_title: null,
    og_description: null,
    canonical_url: '/cardiology',
    is_indexable: true,
    structured_data: null,
    updated_at: new Date().toISOString(),
  },
  '/case-studies': {
    id: '3',
    page_path: '/case-studies',
    meta_title: 'Medical Animation Portfolio | Nanobot Medical',
    meta_description:
      'Explore our portfolio of cardiology, surgical, pharmaceutical, and medical device animations. 500+ cases delivered across 50+ countries.',
    keywords: ['medical animation portfolio', 'case studies', 'animation cases'],
    og_image: '/assets/og-portfolio.webp',
    og_title: null,
    og_description: null,
    canonical_url: '/case-studies',
    is_indexable: true,
    structured_data: null,
    updated_at: new Date().toISOString(),
  },
  '/book-appointment': {
    id: '4',
    page_path: '/book-appointment',
    meta_title: 'Book Cardiology Consultation | Nanobot Medical',
    meta_description:
      'Schedule an in-person or video consultation with our expert cardiologist. Flexible scheduling, secure video calls, and personalized cardiac care.',
    keywords: ['book appointment', 'cardiologist consultation', 'video consultation'],
    og_image: '/assets/og-booking.webp',
    og_title: null,
    og_description: null,
    canonical_url: '/book-appointment',
    is_indexable: true,
    structured_data: null,
    updated_at: new Date().toISOString(),
  },
  '/admin': {
    id: '5',
    page_path: '/admin',
    meta_title: 'Admin Dashboard | Nanobot Medical',
    meta_description: 'Admin dashboard for managing appointments, availability, content, and SEO.',
    keywords: ['admin', 'dashboard', 'nanobot medical'],
    og_image: '/assets/og-admin.webp',
    og_title: null,
    og_description: null,
    canonical_url: '/admin',
    is_indexable: false,
    structured_data: null,
    updated_at: new Date().toISOString(),
  },
};

export const mockDashboardStats = {
  today: 2,
  upcoming: 5,
  total: 156,
  pending: 3,
  completed: 142,
  cancelled: 11,
  recentPatients: mockAppointments.slice(0, 5),
};

export const mockAdminUser = {
  id: 'admin-1',
  email: 'admin@nanobotmedical.com',
  name: 'Admin User',
  role: 'admin',
};

export async function getDoctorProfile(): Promise<DoctorProfile | null> {
  return mockDoctorProfile;
}

export async function getAvailability(): Promise<Availability[]> {
  return mockAvailability;
}

export async function getBlockedDates(): Promise<BlockedDate[]> {
  return mockBlockedDates;
}

export async function getAppointments(filters?: {
  status?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ data: Appointment[]; total: number }> {
  let data = [...mockAppointments];

  if (filters?.status) {
    data = data.filter((a) => a.status === filters.status);
  }
  if (filters?.date) {
    data = data.filter((a) => a.appointment_date === filters.date);
  }

  data.sort(
    (a, b) => new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime()
  );

  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 20;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return { data: data.slice(start, end), total: data.length };
}

export async function getAppointmentById(id: string): Promise<Appointment | null> {
  return mockAppointments.find((a) => a.id === id) || null;
}

export async function createAppointment(
  appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at' | 'booking_reference'>
): Promise<{ success: boolean; data?: Appointment; error?: string }> {
  const newAppointment: Appointment = {
    ...appointment,
    id: `apt-${Date.now()}`,
    booking_reference: `NBM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mockAppointments.push(newAppointment);
  return { success: true, data: newAppointment };
}

export async function updateAppointment(
  id: string,
  updates: Partial<Appointment>
): Promise<{ success: boolean; error?: string }> {
  const index = mockAppointments.findIndex((a) => a.id === id);
  if (index === -1) return { success: false, error: 'Appointment not found' };
  const filteredUpdates = Object.fromEntries(
    Object.entries(updates).filter(([_, v]) => v !== undefined)
  );
  const updated = {
    ...mockAppointments[index],
    ...filteredUpdates,
    updated_at: new Date().toISOString(),
  } as Appointment;
  mockAppointments[index] = updated;
  return { success: true };
}

export async function getCaseStudies(publishedOnly = true): Promise<CaseStudy[]> {
  if (publishedOnly) {
    return mockCaseStudies.filter((cs) => cs.published);
  }
  return mockCaseStudies;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  return mockCaseStudies.find((cs) => cs.slug === slug) || null;
}

export async function getSiteSetting(key: string): Promise<SiteSetting | null> {
  return mockSiteSettings[key] || null;
}

export async function getSEOMetadata(pagePath: string): Promise<SEOMetadata | null> {
  return mockSEOMetadata[pagePath] || null;
}

export async function getDashboardStats() {
  return mockDashboardStats;
}

export async function mockGetAdminSession(): Promise<{
  id: string;
  email: string;
  name: string;
  role: string;
} | null> {
  // For demo, return mock admin if "demo" cookie exists or always return mock
  return mockAdminUser;
}

export async function mockVerifyAdminCredentials(email: string, password: string) {
  if (email === 'admin@nanobotmedical.com' && password === 'demo123456') {
    return mockAdminUser;
  }
  return null;
}

export async function mockCreateAdminSession(admin: {
  id: string;
  email: string;
  name: string;
  role: string;
}) {
  // No-op for demo
  return 'mock-session-token';
}

export async function mockDestroyAdminSession() {
  // No-op for demo
}

export async function sendBookingConfirmation(data: any) {
  console.log('Mock notification sent:', data);
  return { success: true, results: { patient: { success: true }, doctor: { success: true } } };
}
