import { NextRequest, NextResponse } from 'next/server';
import {
  getOffDays,
  getClinicSchedule,
  updateOffDays,
  updateClinicSchedule,
} from '@/lib/supabase/queries';
import { createServerSupabaseClientWithServiceRole } from '@/lib/supabase/server';
import { getTimeSlots, formatTime, normalizeTime, toDateStr } from '@/lib/utils';
import { getAdminUser } from '@/lib/supabase/admin';
import { z } from 'zod';

const timeString = z
  .string()
  .regex(/^\d{2}:\d{2}(:\d{2})?$/)
  .transform((t) => t.slice(0, 5));

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((d) => !Number.isNaN(new Date(`${d}T00:00:00`).getTime()), {
    message: 'Invalid date',
  });

const offDaySchema = z.object({ date: dateString });

const scheduleSchema = z.object({
  start_time: timeString,
  end_time: timeString,
  slot_duration: z.coerce.number().int().min(5).max(120).default(30),
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    const upcoming = searchParams.get('upcoming');

    const supabase = await createServerSupabaseClientWithServiceRole();
    const [offDays, schedule] = await Promise.all([getOffDays(), getClinicSchedule()]);
    const offDayStrings = offDays.map((o) => o.date);

    // Upcoming dates with at least one remaining slot (public booking, no auth)
    if (upcoming === '1') {
      const days = Math.min(parseInt(searchParams.get('days') || '7', 10) || 7, 14);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const fromDate = toDateStr(today);
      const toDate = toDateStr(new Date(today.getTime() + days * 86400000));

      // Lightweight query: only fetch the 3 columns we need, no count/sort overhead
      let existing: { appointment_date: string; appointment_time: string; status: string }[] = [];
      try {
        const r = await supabase
          .from('appointments')
          .select('appointment_date, appointment_time, status')
          .gte('appointment_date', fromDate)
          .lte('appointment_date', toDate);
        existing =
          (r.data as { appointment_date: string; appointment_time: string; status: string }[]) ||
          [];
      } catch (err) {
        console.error('Failed to load appointments for availability:', err);
        existing = [];
      }

      const daysOfWeek = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];
      const months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ];

      const entries: { date: string; display: string; slotCount: number }[] = [];
      for (let i = 1; i <= days; i++) {
        const d = new Date(today.getTime() + i * 86400000);
        const dateStr = toDateStr(d);
        if (offDayStrings.includes(dateStr)) continue;

        const booked = new Set(
          existing
            .filter(
              (a) =>
                a.appointment_date === dateStr &&
                a.status !== 'cancelled' &&
                a.status !== 'rejected'
            )
            .map((a) => normalizeTime(a.appointment_time))
        );
        const allSlots = getTimeSlots(
          schedule.start_time,
          schedule.end_time,
          schedule.slot_duration
        );
        const remaining = allSlots.filter((t) => !booked.has(t));

        if (remaining.length > 0) {
          entries.push({
            date: dateStr,
            display: `${daysOfWeek[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`,
            slotCount: remaining.length,
          });
        }
      }

      return NextResponse.json({
        success: true,
        data: { upcoming: entries, offDays: offDayStrings },
      });
    }

    if (!date) {
      return NextResponse.json({ success: true, data: { offDays: offDayStrings, schedule } });
    }

    // Lightweight query: only fetch the 2 columns we need, no count/sort/pagination
    let appointments: { appointment_time: string; status: string }[] = [];
    try {
      const r = await supabase
        .from('appointments')
        .select('appointment_time, status')
        .eq('appointment_date', date);
      appointments = (r.data as { appointment_time: string; status: string }[]) || [];
    } catch (err) {
      console.error('Failed to load appointments for date:', err);
      appointments = [];
    }

    const isOffDay = offDayStrings.includes(date);
    const booked = new Set(
      appointments
        .filter((a) => a.status !== 'cancelled' && a.status !== 'rejected')
        .map((a) => normalizeTime(a.appointment_time))
    );

    const allSlots = getTimeSlots(schedule.start_time, schedule.end_time, schedule.slot_duration);
    const slots = allSlots.map((time) => ({
      time,
      formatted: formatTime(time),
      available: !isOffDay && !booked.has(time),
    }));

    return NextResponse.json({
      success: true,
      data: {
        date,
        isWorkingDay: !isOffDay,
        slots,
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
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { offDays, schedule } = body;

    if (schedule !== undefined) {
      const scheduleValidation = scheduleSchema.safeParse(schedule);
      if (!scheduleValidation.success) {
        return NextResponse.json(
          {
            success: false,
            error: 'Invalid schedule data',
            details: scheduleValidation.error.flatten(),
          },
          { status: 400 }
        );
      }
      const scheduleResult = await updateClinicSchedule(scheduleValidation.data);
      if (!scheduleResult.success) {
        return NextResponse.json(
          { success: false, error: scheduleResult.error || 'Failed to save schedule' },
          { status: 500 }
        );
      }
    }

    if (offDays !== undefined) {
      if (!Array.isArray(offDays) || offDays.some((d) => typeof d === 'object')) {
        return NextResponse.json(
          { success: false, error: 'offDays must be an array of date strings' },
          { status: 400 }
        );
      }

      const offDayStrings = Array.isArray(offDays)
        ? offDays.map((d) => (typeof d === 'string' ? d : (d as { date: string }).date))
        : [];
      const validation = z.array(offDaySchema).safeParse(offDayStrings.map((date) => ({ date })));

      if (!validation.success) {
        return NextResponse.json(
          {
            success: false,
            error: 'Invalid off days data',
            details: validation.error.flatten(),
          },
          { status: 400 }
        );
      }

      const offDaysResult = await updateOffDays(validation.data.map((o) => o.date));
      if (!offDaysResult.success) {
        return NextResponse.json(
          { success: false, error: offDaysResult.error || 'Failed to save off days' },
          { status: 500 }
        );
      }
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
