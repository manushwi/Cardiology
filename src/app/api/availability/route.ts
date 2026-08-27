import { NextRequest, NextResponse } from 'next/server';
import { getAvailability, getBlockedDates, getAppointments } from '@/lib/mock-data';
import { getAvailableSlots, formatTime } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json(
        { success: false, error: 'Date parameter is required' },
        { status: 400 }
      );
    }

    const [availability, blockedDatesResult, appointmentsResult] = await Promise.all([
      getAvailability(),
      getBlockedDates(),
      getAppointments({ date }),
    ]);

    const blockedDateStrings = blockedDatesResult.map(bd => bd.date);
    const slots = getAvailableSlots(date, availability, blockedDateStrings, appointmentsResult.data);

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
        timezone: 'America/New_York',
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