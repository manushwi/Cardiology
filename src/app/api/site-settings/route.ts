import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import { getAllSiteSettings, setSiteSetting } from '@/lib/supabase/queries';
import { z } from 'zod';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const data = await getAllSiteSettings();
  return NextResponse.json({ success: true, data });
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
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

    const result = await setSiteSetting(validation.data.setting_key, validation.data.setting_value);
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
