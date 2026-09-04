import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import { sendBookingConfirmation, sendStatusChangeNotifications } from '@/lib/notifications';
import { getAppointmentById, getDoctorProfile } from '@/lib/supabase/queries';

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminUser();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { appointmentData, appointmentId, type } = body;

    if (appointmentId) {
      const appointment = await getAppointmentById(appointmentId);
      if (!appointment) {
        return NextResponse.json(
          { success: false, error: 'Appointment not found' },
          { status: 404 }
        );
      }

      const doctor = await getDoctorProfile();
      const notificationData = {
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
      };

      if (type === 'resend') {
        const result = await sendBookingConfirmation(notificationData);
        return NextResponse.json({
          success: result.success,
          results: result.results,
        });
      }

      const status = appointment.status as
        | 'pending'
        | 'confirmed'
        | 'rescheduled'
        | 'completed'
        | 'cancelled'
        | 'rejected';
      const result = await sendStatusChangeNotifications(status, notificationData);
      return NextResponse.json({
        success: result.success,
        results: result.results,
      });
    }

    if (appointmentData) {
      const result = await sendBookingConfirmation(appointmentData);
      return NextResponse.json({
        success: result.success,
        results: result.results,
      });
    }

    return NextResponse.json(
      { success: false, error: 'appointmentData or appointmentId is required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error sending notifications:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send notifications' },
      { status: 500 }
    );
  }
}
