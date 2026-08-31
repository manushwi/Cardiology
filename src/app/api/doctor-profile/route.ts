import { NextRequest, NextResponse } from 'next/server';
import { getDoctorProfile, updateDoctorProfile } from '@/lib/supabase/queries';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import type { DoctorProfile } from '@/types';
import { z } from 'zod';

const doctorUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  specialization: z.string().min(2).optional(),
  biography: z.string().optional(),
  qualifications: z.array(z.string()).optional(),
  experience_years: z.number().int().min(0).optional(),
  consultation_fee: z.number().min(0).optional(),
  profile_image: z.string().nullable().optional(),
  clinic_address: z.string().optional(),
  contact_details: z
    .object({
      phone: z.string().optional(),
      email: z.string().email().optional(),
      address: z.string().optional(),
    })
    .optional(),
  social_links: z
    .object({
      linkedin: z.string().optional(),
      twitter: z.string().optional(),
      instagram: z.string().optional(),
    })
    .optional(),
});

export async function GET() {
  const profile = await getDoctorProfile();
  if (!profile) {
    return NextResponse.json(
      { success: false, error: 'Doctor profile not found' },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, data: profile });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();

    const clean = (str: string) => (str == null ? str : String(str).trim());

    const sanitized = {
      ...body,
      name: body.name ? clean(body.name) : body.name,
      specialization: body.specialization ? clean(body.specialization) : body.specialization,
      clinic_address: body.clinic_address ? clean(body.clinic_address) : body.clinic_address,
      contact_details: body.contact_details
        ? {
            ...body.contact_details,
            phone: body.contact_details.phone
              ? clean(body.contact_details.phone)
              : body.contact_details.phone,
            email: body.contact_details.email
              ? clean(body.contact_details.email)
              : body.contact_details.email,
            address: body.contact_details.address
              ? clean(body.contact_details.address)
              : body.contact_details.address,
          }
        : body.contact_details,
    };

    const validation = doctorUpdateSchema.safeParse(sanitized);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid profile data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await updateDoctorProfile(validation.data as Partial<DoctorProfile>);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update profile' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating doctor profile:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
