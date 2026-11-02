export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  detail: string;
  research?: string;
}

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
}

export interface SpecializationEntry {
  title: string;
  desc: string;
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  specialization: string;
  title?: string;
  tagline?: string;
  location?: string;
  biography: string;
  qualifications: string[];
  skills?: string[];
  education?: EducationEntry[];
  experience?: ExperienceEntry[];
  specializations?: SpecializationEntry[];
  languages?: LanguageEntry[];
  experience_years: number;
  consultation_fee: number;
  profile_image: string | null;
  contact_details: {
    phone: string;
    email: string;
    address: string;
  };
  clinic_address: string;
  clinic_lat?: number | null;
  clinic_lng?: number | null;
  clinic_start_time?: string | null;
  clinic_end_time?: string | null;
  slot_duration?: number | null;
  social_links: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  updated_at: string;
}

export interface Appointment {
  id: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  appointment_type: 'in-person' | 'video' | 'follow-up';
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled' | 'rejected';
  reason: string;
  notes: string | null;
  booking_reference: string;
  created_at: string;
  updated_at: string;
}

export interface Availability {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  slot_duration: number;
  is_active: boolean;
  created_at: string;
}

export interface WorkingDay {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  slot_duration: number;
  created_at: string;
}

export interface BlockedDate {
  id: string;
  date: string;
  reason: string | null;
  created_at: string;
}

export interface OffDay {
  id: string;
  date: string;
  created_at: string;
}

export interface ClinicSchedule {
  start_time: string;
  end_time: string;
  slot_duration: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  short_description: string | null;
  image: string | null;
  video: string | null;
  content: CaseStudyContent;
  meta_title: string | null;
  meta_description: string | null;
  og_image: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CaseStudyContent {
  blocks: ContentBlock[];
}

export interface ContentBlock {
  type: 'text' | 'image' | 'video' | 'gallery' | 'quote' | 'stats';
  content: unknown;
}

export interface SiteSetting {
  id: string;
  setting_key: string;
  setting_value: unknown;
  updated_at: string;
}

export interface SiteSocialLinks {
  linkedin?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
}

/**
 * Site-wide / global SEO settings surfaced in the admin SEO panel.
 * All values are stored as JSONB in site_settings and read by layouts,
 * JSON-LD components and metadata generators.
 */
export interface SiteWideSettings {
  site_name: string;
  site_tagline: string;
  site_url: string;
  default_og_image: string;
  default_og_title: string;
  default_og_description: string;
  default_keywords: string[];
  doctor_name: string;
  doctor_specialty: string;
  doctor_phone: string;
  doctor_email: string;
  clinic_name: string;
  clinic_address: string;
  clinic_city: string;
  clinic_region: string;
  clinic_postal_code: string;
  clinic_country: string;
  opening_hours: string;
  social_links: SiteSocialLinks;
}

export type SiteWideSettingKey = keyof SiteWideSettings;

export interface SEOMetadata {
  id: string;
  page_path: string;
  meta_title: string | null;
  meta_description: string | null;
  keywords: string[];
  og_image: string | null;
  og_title: string | null;
  og_description: string | null;
  canonical_url: string | null;
  is_indexable: boolean;
  structured_data: unknown;
  updated_at: string;
}

export interface Admin {
  id: string;
  email: string;
  name: string | null;
  role: string;
  created_at: string;
}

export type ReviewStatus = 'pending' | 'published' | 'rejected';

export interface Review {
  id: string;
  patient_name: string;
  condition: string | null;
  rating: number;
  quote: string;
  consent_granted: boolean;
  contact_email: string | null;
  avatar_url: string | null;
  status: ReviewStatus;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export type BookingStep = 'doctor' | 'type' | 'date' | 'time' | 'details' | 'contact' | 'confirm';

export interface BookingState {
  step: BookingStep;
  doctorId: string;
  appointmentType: 'in-person' | 'video' | 'follow-up';
  date: string;
  time: string;
  patient: {
    name: string;
    email: string;
    phone: string;
  };
  reason: string;
  referenceId: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  slots: TimeSlot[];
  timezone: string;
}

export interface NotificationPayload {
  to: string;
  template: string;
  variables: Record<string, string>;
}

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  sort_order: number;
  published: boolean;
  featured: boolean;
  file_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Award {
  id: string;
  title: string;
  description: string;
  image_url: string;
  file_id?: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type MediaLinkType = 'instagram' | 'youtube';

export interface MediaLink {
  id: string;
  type: MediaLinkType;
  url: string;
  caption: string;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
