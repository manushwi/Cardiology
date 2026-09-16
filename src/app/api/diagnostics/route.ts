import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import { createServerSupabaseClientWithServiceRole } from '@/lib/supabase/server';

export async function GET() {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = await createServerSupabaseClientWithServiceRole();

    const [{ count }, { data: latest }] = await Promise.all([
      supabase.from('appointments').select('*', { count: 'exact', head: true }),
      supabase
        .from('appointments')
        .select(
          'booking_reference, patient_name, patient_email, appointment_date, appointment_time, status, created_at'
        )
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

    let supabaseUrlHost = '';
    try {
      supabaseUrlHost = new URL(process.env['NEXT_PUBLIC_SUPABASE_URL'] || '').host;
    } catch {
      supabaseUrlHost = '(invalid or missing)';
    }

    return NextResponse.json({
      success: true,
      env: {
        supabaseUrlHost,
        hasResendKey: Boolean(process.env['RESEND_API_KEY']),
        emailFrom: process.env['EMAIL_FROM'] || '(unset)',
        emailDoctor: process.env['EMAIL_DOCTOR'] || '(unset)',
        siteUrl: process.env['NEXT_PUBLIC_SITE_URL'] || '(unset)',
      },
      appointments: {
        total: count || 0,
        latest: latest || [],
      },
    });
  } catch (error) {
    console.error('Diagnostics error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load diagnostics' },
      { status: 500 }
    );
  }
}
