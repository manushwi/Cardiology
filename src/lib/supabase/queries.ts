import { IMAGES } from '@/lib/imagekit';
import { toDateStr } from '@/lib/utils';
import { createServerSupabaseClientWithServiceRole } from './server';
import type {
  DoctorProfile,
  Appointment,
  OffDay,
  ClinicSchedule,
  CaseStudy,
  SiteSetting,
  SiteWideSettings,
  SEOMetadata,
  Review,
  ReviewStatus,
  GalleryImage,
  Award,
  MediaLink,
  MediaLinkType,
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

export async function getAppointmentsInRange(
  fromDate: string,
  toDate: string
): Promise<Appointment[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .gte('appointment_date', fromDate)
    .lte('appointment_date', toDate);

  if (error || !data) return [];
  return data as Appointment[];
}

export async function getAppointmentById(id: string): Promise<Appointment | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('appointments').select('*').eq('id', id).single();
  if (error || !data) return null;
  return data as Appointment;
}

export async function createAppointment(
  appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at' | 'booking_reference'>
): Promise<{ success: boolean; data?: Appointment; error?: string; code?: string }> {
  const supabase = await getSupabase();
  const bookingReference = `NBM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const { data, error } = await supabase
    .from('appointments')
    .insert({ ...appointment, booking_reference: bookingReference })
    .select()
    .single();

  if (error) return { success: false, error: error.message, code: error.code };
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

export async function getOffDays(): Promise<OffDay[]> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('off_days')
    .select('*')
    .gte('date', toDateStr(new Date()))
    .order('date');

  if (error || !data) return [];
  return data as OffDay[];
}

export async function updateOffDays(
  dates: string[]
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();

  const { error: deleteError } = await supabase
    .from('off_days')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (deleteError) return { success: false, error: deleteError.message };

  if (dates.length === 0) return { success: true };

  const { error } = await supabase.from('off_days').insert(dates.map((date) => ({ date })));
  if (error) return { success: false, error: error.message };

  return { success: true };
}

export async function getClinicSchedule(): Promise<ClinicSchedule> {
  const profile = await getDoctorProfile();
  if (!profile) {
    return { start_time: '09:00', end_time: '17:00', slot_duration: 30 };
  }
  return {
    start_time: profile.clinic_start_time || '09:00',
    end_time: profile.clinic_end_time || '17:00',
    slot_duration: profile.slot_duration || 30,
  };
}

export async function updateClinicSchedule(
  schedule: ClinicSchedule
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const profile = await getDoctorProfile();
  if (!profile) return { success: false, error: 'Doctor profile not found' };

  const { error } = await supabase
    .from('doctor_profile')
    .update({
      clinic_start_time: schedule.start_time,
      clinic_end_time: schedule.end_time,
      slot_duration: schedule.slot_duration,
      updated_at: new Date().toISOString(),
    })
    .eq('id', profile.id);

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
    // setting_key is UNIQUE — target it so re-saving a key updates the existing
    // row instead of inserting a duplicate (which failed on the 2nd save).
    .upsert(
      { setting_key: key, setting_value: value, updated_at: new Date().toISOString() },
      { onConflict: 'setting_key' }
    );
  if (error) return { success: false, error: error.message };
  return { success: true };
}

const SITE_WIDE_DEFAULTS: SiteWideSettings = {
  site_name: 'Dr. Saurabh Biswas | Cardiology',
  site_tagline:
    'Consultant Interventional Cardiologist — Specializing in Coronary Interventions & Structural Heart Care',
  site_url: '',
  default_og_image: IMAGES.landing,
  default_og_title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
  default_og_description:
    'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
  default_keywords: [
    'cardiologist kolkata',
    'Dr Saurabh Biswas',
    'angioplasty',
    'pacemaker implant',
    'heart doctor',
    'cardiac clinic salt lake',
    'cardiologist online booking',
  ],
  doctor_name: 'Dr. Saurabh Biswas',
  doctor_specialty: 'Consultant Interventional Cardiologist',
  doctor_phone: '+91 7015731540',
  doctor_email: 'doctors.beyond.medicine.india@gmail.com',
  clinic_name: 'Biswas Heart Care Clinic',
  clinic_address: 'Biswas Heart Care Clinic, 1st Floor, Medical Plaza, Salt Lake',
  clinic_city: 'Kolkata',
  clinic_region: 'West Bengal',
  clinic_postal_code: '700091',
  clinic_country: 'IN',
  opening_hours: 'Mo-Fr 09:00-17:00',
  social_links: {},
};

export async function getSiteWideSettings(): Promise<SiteWideSettings> {
  const all = await getAllSiteSettings();
  const collected: Record<string, unknown> = {};
  for (const setting of all) {
    if (setting.setting_key in SITE_WIDE_DEFAULTS) {
      const raw = setting.setting_value;
      let value: unknown = raw;
      if (typeof raw === 'string') {
        try {
          value = JSON.parse(raw);
        } catch {
          value = raw;
        }
      }
      collected[setting.setting_key] = value;
    }
  }
  return { ...SITE_WIDE_DEFAULTS, ...collected } as SiteWideSettings;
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
    // page_path is UNIQUE — target it so re-saving a page updates the same row
    // instead of inserting a duplicate (which failed on the 2nd save).
    .upsert({ ...metadata, updated_at: new Date().toISOString() }, { onConflict: 'page_path' });
  if (error) return { success: false, error: error.message };

  // Any duplicate rows left behind by older broken saves break public lookups
  // (`.single()` fails) — keep only the newest row per page_path.
  await dedupeRows(supabase, 'seo_metadata', 'page_path');

  return { success: true };
}

export async function deleteSEOMetadata(
  pagePaths: string[]
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  if (!supabase || pagePaths.length === 0) return { success: true };
  const { error } = await supabase.from('seo_metadata').delete().in('page_path', pagePaths);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

async function dedupeRows(
  supabase: Awaited<ReturnType<typeof getSupabase>>,
  table: 'seo_metadata' | 'site_settings',
  key: 'page_path' | 'setting_key'
): Promise<void> {
  if (!supabase) return;
  const { data } = await supabase.from(table).select(`id,${key},updated_at`);
  const rows = (data ?? []) as Array<{ id: string; [k: string]: unknown; updated_at: unknown }>;
  if (rows.length <= 1) return;

  const newest = new Map<string, { id: string; time: number }>();
  for (const row of rows) {
    const k = String(row[key]);
    const time = row.updated_at ? new Date(String(row.updated_at)).getTime() : 0;
    const current = newest.get(k);
    if (!current || time > current.time) newest.set(k, { id: row.id, time });
  }

  const dupIds = rows
    .filter((row) => row.id !== newest.get(String(row[key]))?.id)
    .map((row) => row.id);
  if (dupIds.length > 0) {
    const { error } = await supabase.from(table).delete().in('id', dupIds);
    if (error) console.error(`dedupe ${table} failed:`, error.message);
  }
}

export async function getDashboardStats(): Promise<{
  today: number;
  upcoming: number;
  total: number;
  pending: number;
  completed: number;
  cancelled: number;
  totalReviews: number;
  pendingReviews: number;
  totalGallery: number;
  recentPatients: Appointment[];
}> {
  const supabase = await getSupabase();
  const today = toDateStr(new Date());

  const [
    { count: todayCount },
    { count: upcomingCount },
    { count: totalCount },
    { count: pendingCount },
    { count: completedCount },
    { count: cancelledCount },
    { count: totalReviewsCount },
    { count: pendingReviewsCount },
    { count: totalGalleryCount },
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
    supabase.from('reviews').select('*', { count: 'exact', head: true }),
    supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('gallery_images').select('*', { count: 'exact', head: true }),
    supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(5),
  ]);

  return {
    today: todayCount || 0,
    upcoming: upcomingCount || 0,
    total: totalCount || 0,
    pending: pendingCount || 0,
    completed: completedCount || 0,
    cancelled: cancelledCount || 0,
    totalReviews: totalReviewsCount || 0,
    pendingReviews: pendingReviewsCount || 0,
    totalGallery: totalGalleryCount || 0,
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
    .eq('featured', true)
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

// ---------- Gallery ----------

export async function getGalleryImages(publishedOnly = true): Promise<GalleryImage[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  let query = supabase
    .from('gallery_images')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (publishedOnly) {
    query = query.eq('published', true);
  }

  const { data, error } = await query;
  if (error) return [];
  return data as GalleryImage[];
}

export async function getFeaturedGalleryImages(): Promise<GalleryImage[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('gallery_images')
    .select('*')
    .eq('published', true)
    .eq('featured', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
    .limit(6);
  if (error) return [];
  return data as GalleryImage[];
}

export async function getGalleryImageById(id: string): Promise<GalleryImage | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('gallery_images').select('*').eq('id', id).single();
  if (error || !data) return null;
  return data as GalleryImage;
}

export async function createGalleryImage(
  image: Omit<GalleryImage, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: GalleryImage; error?: string }> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('gallery_images').insert(image).select().single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as GalleryImage };
}

export async function updateGalleryImage(
  id: string,
  updates: Partial<GalleryImage>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('gallery_images')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteGalleryImage(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('gallery_images').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function reorderGalleryImages(
  items: { id: string; sort_order: number }[]
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const updates = items.map((item) =>
    supabase
      .from('gallery_images')
      .update({ sort_order: item.sort_order, updated_at: new Date().toISOString() })
      .eq('id', item.id)
  );
  const results = await Promise.all(updates);
  const firstError = results.find((r) => r.error);
  if (firstError?.error) return { success: false, error: firstError.error.message };
  return { success: true };
}

// ---------- Awards & Certificates ----------

export async function getAwards(publishedOnly = true): Promise<Award[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  let query = supabase
    .from('awards')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (publishedOnly) {
    query = query.eq('published', true);
  }

  const { data, error } = await query;
  if (error) return [];
  return data as Award[];
}

export async function getAwardById(id: string): Promise<Award | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('awards').select('*').eq('id', id).single();
  if (error || !data) return null;
  return data as Award;
}

export async function createAward(
  award: Omit<Award, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: Award; error?: string }> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('awards').insert(award).select().single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Award };
}

export async function updateAward(
  id: string,
  updates: Partial<Award>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('awards')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteAward(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('awards').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ---------- Media Links ----------

export async function getMediaLinks(type?: MediaLinkType): Promise<MediaLink[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  let query = supabase
    .from('media_links')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (type) {
    query = query.eq('type', type);
  }

  const { data, error } = await query;
  if (error) return [];
  return data as MediaLink[];
}

export async function getAllMediaLinks(type?: MediaLinkType): Promise<MediaLink[]> {
  const supabase = await getSupabase();
  if (!supabase) return [];
  let query = supabase
    .from('media_links')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (type) {
    query = query.eq('type', type);
  }

  const { data, error } = await query;
  if (error) return [];
  return data as MediaLink[];
}

export async function createMediaLink(
  link: Omit<MediaLink, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: MediaLink; error?: string }> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.from('media_links').insert(link).select().single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as MediaLink };
}

export async function updateMediaLink(
  id: string,
  updates: Partial<MediaLink>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('media_links')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteMediaLink(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await getSupabase();
  const { error } = await supabase.from('media_links').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
