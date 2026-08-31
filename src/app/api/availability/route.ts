import { NextRequest, NextResponse } from 'next/server';
import {
  getAvailability,
  getBlockedDates,
  getAppointments,
  updateAvailability,
} from '@/lib/supabase/queries';
import { getAvailableSlots, formatTime } from '@/lib/utils';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import { z } from 'zod';

const availabilityRowSchema = z.object({
  day_of_week: z.number().int().min(0).max(6),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  end_time: z.string().regex(/^\d{2}:\d{2}$/),
  slot_duration: z.number().int().min(5).max(120).default(30),
  is_active: z.boolean().default(true),
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');

    if (!date) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json(
          { success: false, error: 'Date parameter is required' },
          { status: 400 }
        );
      }

      const [availability, blockedDates] = await Promise.all([
        getAvailability(),
        getBlockedDates(),
      ]);

      return NextResponse.json({ success: true, data: { availability, blockedDates } });
    }

    const [availability, blockedDatesResult, appointmentsResult] = await Promise.all([
      getAvailability(),
      getBlockedDates(),
      getAppointments({ date }),
    ]);

    const blockedDateStrings = blockedDatesResult.map((bd) => bd.date);
    const slots = getAvailableSlots(
      date,
      availability,
      blockedDateStrings,
      appointmentsResult.data
    );

    const formattedSlots = slots.map((time) => ({
      time,
      formatted: formatTime(time),
      available: true,
    }));

    return NextResponse.json({
      success: true,
      data: {
        date,
        slots: formattedSlots,
        timezone: 'Asia/Kolkata',
      },
    });
  } catch (error) {
    console.error('Error fetching availability:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { availability } = body;

    if (!Array.isArray(availability) || availability.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Availability rows are required' },
        { status: 400 }
      );
    }

    const validation = z.array(availabilityRowSchema).safeParse(availability);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid availability data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await updateAvailability(validation.data);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to save availability' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving availability:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save availability' },
      { status: 500 }
    );
  }
}
