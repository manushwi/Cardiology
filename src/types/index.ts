export interface DoctorProfile {
  id: string;
  name: string;
  specialization: string;
  biography: string;
  qualifications: string[];
  experience_years: number;
  consultation_fee: number;
  profile_image: string | null;
  contact_details: {
    phone: string;
    email: string;
    address: string;
  };
  clinic_address: string;
  social_links: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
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
  status: 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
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

export interface BlockedDate {
  id: string;
  date: string;
  reason: string | null;
  created_at: string;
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

export interface SEOMetadata {
  id: string;
  page_path: string;
  meta_title: string | null;
  meta_description: string | null;
  og_image: string | null;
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
