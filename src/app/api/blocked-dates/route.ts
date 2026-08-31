import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import { addBlockedDate, removeBlockedDate } from '@/lib/supabase/queries';
import { z } from 'zod';

const blockedDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  reason: z.string().max(200).optional(),
});

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = blockedDateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid date', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await addBlockedDate(validation.data.date, validation.data.reason);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to add blocked date' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error adding blocked date:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add blocked date' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = request.nextUrl;
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Blocked date ID is required' },
        { status: 400 }
      );
    }

    const result = await removeBlockedDate(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to remove blocked date' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing blocked date:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to remove blocked date' },
      { status: 500 }
    );
  }
}
