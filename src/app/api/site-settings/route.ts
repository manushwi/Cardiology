import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import { getAllSiteSettings, setSiteSetting } from '@/lib/supabase/queries';
import { z } from 'zod';

export async function GET() {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const data = await getAllSiteSettings();
  return NextResponse.json({ success: true, data });
}

const ARRAY_KEYS = new Set(['default_keywords', 'social_links']);
const STRING_KEYS = new Set([
  'site_name',
  'site_tagline',
  'site_url',
  'default_og_image',
  'default_og_title',
  'default_og_description',
  'doctor_name',
  'doctor_specialty',
  'doctor_phone',
  'doctor_email',
  'clinic_name',
  'clinic_address',
  'clinic_city',
  'clinic_region',
  'clinic_postal_code',
  'clinic_country',
  'opening_hours',
]);

function normalizeValue(settingKey: string, raw: unknown): unknown {
  if (raw == null) return raw;
  if (ARRAY_KEYS.has(settingKey)) {
    if (typeof raw === 'string') {
      return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (Array.isArray(raw)) return raw.filter((s) => typeof s === 'string');
    return raw;
  }
  if (STRING_KEYS.has(settingKey)) {
    if (typeof raw === 'string') return raw;
    if (Array.isArray(raw)) return raw.join(', ');
    return String(raw);
  }
  return raw;
}

export async function PUT(request: NextRequest) {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = z
      .object({
        setting_key: z.string().min(1),
        setting_value: z.unknown(),
      })
      .safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ success: false, error: 'Invalid setting' }, { status: 400 });
    }

    const { setting_key, setting_value } = validation.data;
    const normalized = normalizeValue(setting_key, setting_value);

    const result = await setSiteSetting(setting_key, normalized);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to save setting' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving site setting:', error);
    return NextResponse.json({ success: false, error: 'Failed to save setting' }, { status: 500 });
  }
}
