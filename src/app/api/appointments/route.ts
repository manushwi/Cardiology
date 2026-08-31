import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import {
  getDoctorProfile,
  getAvailability,
  getBlockedDates,
  createAppointment,
  getAppointments,
  updateAppointment,
} from '@/lib/supabase/queries';
import { sendBookingConfirmation } from '@/lib/notifications';
import { getAvailableSlots, formatDate, formatTime } from '@/lib/utils';
import { z } from 'zod';

const createAppointmentSchema = z.object({
  doctorId: z.string().uuid(),
  appointmentType: z.enum(['in-person', 'video', 'follow-up']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  patient: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(10),
  }),
  reason: z.string().optional(),
});

const updateAppointmentSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'rescheduled', 'completed', 'cancelled']).optional(),
  appointment_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  appointment_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .optional(),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status') || undefined;
    const date = searchParams.get('date') || undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');

    const { data, total } = await getAppointments({ status, date, page, pageSize });

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = createAppointmentSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid request data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { doctorId, appointmentType, date, time, patient, reason } = validation.data;

    // Verify slot is available
    const [availability, blockedDatesResult, existingAppointments] = await Promise.all([
      getAvailability(),
      getBlockedDates(),
      getAppointments({ date }),
    ]);

    const blockedDateStrings = blockedDatesResult.map((bd) => bd.date);
    const availableSlots = getAvailableSlots(
      date,
      availability,
      blockedDateStrings,
      existingAppointments.data
    );

    if (!availableSlots.includes(time)) {
      return NextResponse.json(
        { success: false, error: 'Selected time slot is no longer available' },
        { status: 409 }
      );
    }

    // Create appointment
    const result = await createAppointment({
      patient_name: patient.name,
      patient_email: patient.email,
      patient_phone: patient.phone,
      appointment_type: appointmentType,
      appointment_date: date,
      appointment_time: time,
      reason: reason || '',
      status: 'pending',
      notes: '',
    });

    if (!result.success || !result.data) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to create appointment' },
        { status: 500 }
      );
    }

    const appointment = result.data;

    // Get doctor profile for notifications
    const doctor = await getDoctorProfile();

    // Send notifications (non-blocking)
    sendBookingConfirmation({
      patient_name: appointment.patient_name,
      patient_phone: appointment.patient_phone,
      patient_email: appointment.patient_email,
      appointment_date: appointment.appointment_date,
      appointment_time: appointment.appointment_time,
      appointment_type: appointment.appointment_type,
      reason: appointment.reason,
      booking_reference: appointment.booking_reference,
      doctor_name: doctor?.name || 'Dr. Cardiologist',
      clinic_info: doctor?.clinic_address || 'Nanobot Medical Clinic',
      clinic_address: doctor?.clinic_address || 'Nanobot Medical Clinic',
      doctor_phone: doctor?.contact_details?.phone || '',
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      data: {
        bookingReference: appointment.booking_reference,
        appointment: {
          date: appointment.appointment_date,
          time: appointment.appointment_time,
          type: appointment.appointment_type,
        },
      },
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Appointment ID is required' },
        { status: 400 }
      );
    }

    const validation = updateAppointmentSchema.safeParse(updates);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid update data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await updateAppointment(id, validation.data);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update appointment' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating appointment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update appointment' },
      { status: 500 }
    );
  }
}
