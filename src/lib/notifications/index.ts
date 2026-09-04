import { sendAppointmentEmails, sendStatusChangeEmail, type AppointmentStatus } from './email';
import { getDoctorProfile } from '@/lib/supabase/queries';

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
}

function mapToEmailData(
  data: NotificationData & {
    doctor_name: string;
    clinic_info: string;
    clinic_address: string;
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

async function buildEmailData(data: NotificationData) {
  const doctorProfile = await getDoctorProfile();

  const notificationData = {
    ...data,
    doctor_name: data.doctor_name || doctorProfile?.name || 'Dr. Cardiologist',
    clinic_info: data.clinic_info || doctorProfile?.contact_details?.address || 'Nanobot Medical Clinic',
    clinic_address: data.clinic_address || doctorProfile?.clinic_address || 'Nanobot Medical Clinic',
  };

  return mapToEmailData(notificationData);
}

export async function sendAppointmentEmailNotifications(data: NotificationData): Promise<{
  patient: { success: boolean; error?: string };
  doctor: { success: boolean; error?: string };
}> {
  const emailData = await buildEmailData(data);
  return sendAppointmentEmails(emailData);
}

export async function sendBookingConfirmation(data: NotificationData): Promise<{
  success: boolean;
  results: {
    patient: { success: boolean; error?: string };
    doctor: { success: boolean; error?: string };
  };
}> {
  const emailResults = await sendAppointmentEmailNotifications(data);

  const success = emailResults.patient.success || emailResults.doctor.success;

  console.log('Email notification results:', {
    bookingReference: data.booking_reference,
    patient: emailResults.patient.success,
    doctor: emailResults.doctor.success,
  });

  return {
    success,
    results: emailResults,
  };
}

export async function sendStatusChangeNotifications(
  status: AppointmentStatus,
  data: NotificationData
): Promise<{ success: boolean; results: { email: { success: boolean; error?: string } } }> {
  const emailData = await buildEmailData(data);

  const emailResult = await sendStatusChangeEmail(status, emailData);

  console.log('Status change notification results:', {
    bookingReference: data.booking_reference,
    status,
    email: emailResult.success,
  });

  return {
    success: emailResult.success,
    results: { email: emailResult },
  };
}
