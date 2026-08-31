import { createServerSupabaseClientWithServiceRole } from './server';
import type {
  DoctorProfile,
  Appointment,
  Availability,
  BlockedDate,
  CaseStudy,
  SiteSetting,
  SEOMetadata,
  Review,
  ReviewStatus,
} from '@/types';

async function getSupabase() {
  return createServerSupabaseClientWithServiceRole();
}

export async function getDoctorProfile(): Promise<DoctorProfile | null> {
  const supabase = await getSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase.from('doctor_profile').select('*').single();

  if (error || !data) return null;
  return data as DoctorProfile;
}

export async function updateDoctorProfile(
  updates: Partial<DoctorProfile>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('doctor_profile')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', (await getDoctorProfile())?.id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getAppointments(filters?: {
  status?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ data: Appointment[]; total: number }> {
  const supabase = await getSupabase();
  let query = supabase.from('appointments').select('*', { count: 'exact' });

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }
  if (filters?.date) {
    query = query.eq('appointment_date', filters.date);
  }

  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  query = query
    .order('appointment_date', { ascending: true })
    .order('appointment_time', { ascending: true })
    .range(from, to);

  const { data, error, count } = await query;

  if (error) return { data: [], total: 0 };
  return { data: data as Appointment[], total: count || 0 };
}

export async function getAppointmentById(id: string): Promise<Appointment | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('appointments').select('*').eq('id', id).single();
  if (error || !data) return null;
  return data as Appointment;
}

export async function createAppointment(
  appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at' | 'booking_reference'>
): Promise<{ success: boolean; data?: Appointment; error?: string }> {
  const supabase = await getSupabase();
  const bookingReference = `NBM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const { data, error } = await supabase
    .from('appointments')
    .insert({ ...appointment, booking_reference: bookingReference })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Appointment };
}

export async function updateAppointment(
  id: string,
  updates: Partial<Appointment>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('appointments')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getAvailability(): Promise<Availability[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('availability')
    .select('*')
    .eq('is_active', true)
    .order('day_of_week')
    .order('start_time');

  if (error) return [];
  return data as Availability[];
}

export async function updateAvailability(
  availability: Omit<Availability, 'id' | 'created_at'>[]
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();

  // Delete existing and insert new
  const { error: deleteError } = await supabase
    .from('availability')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (deleteError) return { success: false, error: deleteError.message };

  const { error } = await supabase.from('availability').insert(availability);
  if (error) return { success: false, error: error.message };

  return { success: true };
}

export async function getBlockedDates(): Promise<BlockedDate[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('blocked_dates')
    .select('*')
    .gte('date', new Date().toISOString().split('T')[0])
    .order('date');

  if (error) return [];
  return data as BlockedDate[];
}

export async function addBlockedDate(
  date: string,
  reason?: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('blocked_dates').insert({ date, reason });
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function removeBlockedDate(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('blocked_dates').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getCaseStudies(publishedOnly = true): Promise<CaseStudy[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  let query = supabase.from('case_studies').select('*').order('created_at', { ascending: false });

  if (publishedOnly) {
    query = query.eq('published', true);
  }

  const { data, error } = await query;
  if (error) return [];
  return data as CaseStudy[];
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('case_studies').select('*').eq('slug', slug).single();
  if (error || !data) return null;
  return data as CaseStudy;
}

export async function createCaseStudy(
  caseStudy: Omit<CaseStudy, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: CaseStudy; error?: string }> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('case_studies').insert(caseStudy).select().single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as CaseStudy };
}

export async function updateCaseStudy(
  id: string,
  updates: Partial<CaseStudy>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('case_studies')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteCaseStudy(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('case_studies').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getSiteSetting(key: string): Promise<SiteSetting | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('setting_key', key)
    .single();
  if (error || !data) return null;
  return data as SiteSetting;
}

export async function setSiteSetting(
  key: string,
  value: unknown
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('site_settings')
    .upsert({ setting_key: key, setting_value: value, updated_at: new Date().toISOString() });
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getSEOMetadata(pagePath: string): Promise<SEOMetadata | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('seo_metadata')
    .select('*')
    .eq('page_path', pagePath)
    .single();
  if (error || !data) return null;
  return data as SEOMetadata;
}

export async function getAllSEOMetadata(): Promise<SEOMetadata[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('seo_metadata').select('*').order('page_path');
  if (error) return [];
  return data as SEOMetadata[];
}

export async function getAllSiteSettings(): Promise<SiteSetting[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('site_settings').select('*').order('setting_key');
  if (error) return [];
  return data as SiteSetting[];
}

export async function setSEOMetadata(
  metadata: Omit<SEOMetadata, 'id' | 'updated_at'>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('seo_metadata')
    .upsert({ ...metadata, updated_at: new Date().toISOString() });
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getDashboardStats(): Promise<{
  today: number;
  upcoming: number;
  total: number;
  pending: number;
  completed: number;
  cancelled: number;
  recentPatients: Appointment[];
}> {
  const supabase = await getSupabase();
  const today = new Date().toISOString().split('T')[0];

  const [
    { count: todayCount },
    { count: upcomingCount },
    { count: totalCount },
    { count: pendingCount },
    { count: completedCount },
    { count: cancelledCount },
    { data: recentPatients },
  ] = await Promise.all([
    supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('appointment_date', today),
    supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .gte('appointment_date', today)
      .in('status', ['pending', 'confirmed']),
    supabase.from('appointments').select('*', { count: 'exact', head: true }),
    supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending'),
    supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed'),
    supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'cancelled'),
    supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(5),
  ]);

  return {
    today: todayCount || 0,
    upcoming: upcomingCount || 0,
    total: totalCount || 0,
    pending: pendingCount || 0,
    completed: completedCount || 0,
    cancelled: cancelledCount || 0,
    recentPatients: (recentPatients || []) as Appointment[],
  };
}

export type ReviewFilters = {
  status?: ReviewStatus;
  page?: number;
  pageSize?: number;
};

export async function getReviews(
  filters?: ReviewFilters
): Promise<{ data: Review[]; total: number }> {
  const supabase = await getSupabase();
  let query = supabase.from('reviews').select('*', { count: 'exact' });

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }

  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 50;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  query = query.order('created_at', { ascending: false }).range(from, to);

  const { data, error, count } = await query;
  if (error) return { data: [], total: 0 };
  return { data: data as Review[], total: count || 0 };
}

export async function getPublishedReviews(): Promise<Review[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('status', 'published')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) return [];
  return data as Review[];
}

export async function createReview(
  input: Pick<
    Review,
    'patient_name' | 'condition' | 'rating' | 'quote' | 'consent_granted' | 'contact_email'
  >
): Promise<{ success: boolean; data?: Review; error?: string }> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('reviews')
    .insert({ ...input, status: 'pending' })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Review };
}

export async function updateReview(
  id: string,
  updates: Partial<Review>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('reviews')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteReview(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('reviews').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
