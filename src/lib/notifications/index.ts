import { sendAppointmentWhatsAppNotifications } from './whatsapp';
import { sendAppointmentEmails } from './email';
import { getDoctorProfile } from '@/lib/supabase/queries';
import type { DoctorProfile } from '@/types';

export interface NotificationData {
  patient_name: string;
  patient_phone: string;
  patient_email: string;
  appointment_date: string;
  appointment_time: string;
  appointment_type: string;
  reason: string;
  booking_reference: string;
  doctor_name?: string;
  clinic_info?: string;
  clinic_address?: string;
  doctor_phone?: string;
}

function mapToEmailData(
  data: NotificationData & {
    doctor_name: string;
    clinic_info: string;
    clinic_address: string;
    doctor_phone: string;
  }
) {
  return {
    patientName: data.patient_name,
    patientEmail: data.patient_email,
    patientPhone: data.patient_phone,
    doctorName: data.doctor_name,
    date: data.appointment_date,
    time: data.appointment_time,
    type: data.appointment_type,
    reason: data.reason,
    bookingReference: data.booking_reference,
    clinicInfo: data.clinic_info,
    clinicAddress: data.clinic_address,
  };
}

export async function sendAllNotifications(data: NotificationData): Promise<{
  whatsapp: {
    patient: { success: boolean; error?: string };
    doctor: { success: boolean; error?: string };
  };
  email: {
    patient: { success: boolean; error?: string };
    doctor: { success: boolean; error?: string };
  };
}> {
  const doctorProfile = await getDoctorProfile();

  const notificationData = {
    ...data,
    doctor_name: doctorProfile?.name || 'Dr. Cardiologist',
    clinic_info: doctorProfile?.contact_details?.address || 'Nanobot Medical Clinic',
    clinic_address: doctorProfile?.clinic_address || 'Nanobot Medical Clinic',
    doctor_phone: doctorProfile?.contact_details?.phone || '',
  };

  const emailData = mapToEmailData(notificationData);

  // Send notifications in parallel with retry logic
  const [whatsappResult, emailResult] = await Promise.allSettled([
    sendAppointmentWhatsAppNotifications(notificationData),
    sendAppointmentEmails(emailData),
  ]);

  return {
    whatsapp:
      whatsappResult.status === 'fulfilled'
        ? whatsappResult.value
        : {
            patient: { success: false, error: whatsappResult.reason?.message },
            doctor: { success: false, error: whatsappResult.reason?.message },
          },
    email:
      emailResult.status === 'fulfilled'
        ? emailResult.value
        : {
            patient: { success: false, error: emailResult.reason?.message },
            doctor: { success: false, error: emailResult.reason?.message },
          },
  };
}

export async function sendBookingConfirmation(
  data: NotificationData
): Promise<{ success: boolean; results: Awaited<ReturnType<typeof sendAllNotifications>> }> {
  const results = await sendAllNotifications(data);

  const whatsappSuccess = results.whatsapp.patient.success || results.whatsapp.doctor.success;
  const emailSuccess = results.email.patient.success || results.email.doctor.success;

  // Log results for monitoring
  console.log('Notification results:', {
    bookingReference: data.booking_reference,
    whatsapp: {
      patient: results.whatsapp.patient.success,
      doctor: results.whatsapp.doctor.success,
    },
    email: {
      patient: results.email.patient.success,
      doctor: results.email.doctor.success,
    },
  });

  // Return success if at least one channel worked for patient
  return {
    success: whatsappSuccess || emailSuccess,
    results,
  };
}
