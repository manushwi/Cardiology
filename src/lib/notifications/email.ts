import { Resend } from 'resend';
import { IMAGES } from '@/lib/imagekit';

function getResendClient() {
  return new Resend(process.env['RESEND_API_KEY']!);
}

const FROM_EMAIL = process.env['EMAIL_FROM'] || 'appointments@nanobotmedical.com';
const DOCTOR_EMAIL = process.env['EMAIL_DOCTOR'] || 'doctor@nanobotmedical.com';

interface AppointmentEmailData {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  reason: string;
  bookingReference: string;
  clinicInfo: string;
  clinicAddress: string;
}

function formatEmailDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatEmailTime(time: string): string {
  const parts = time.split(':');
  const hours = parts[0] || '0';
  const minutes = parts[1] || '00';
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

function getEmailStyles(): string {
  return `
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; background: #f5f5f5; }
      .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
      .header { background: #030303; padding: 40px 30px; text-align: center; }
      .logo { display: inline-block; }
      .logo img { width: 120px; height: auto; border-radius: 8px; }
      .content { padding: 40px 30px; }
      .greeting { font-size: 24px; font-weight: 600; color: #030303; margin-bottom: 16px; }
      .message { font-size: 16px; color: #4a4a4a; margin-bottom: 30px; line-height: 1.7; }
      .details-card { background: #f8f9fa; border-radius: 12px; padding: 24px; margin-bottom: 30px; border: 1px solid #e9ecef; }
      .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e9ecef; }
      .detail-row:last-child { border-bottom: none; }
      .detail-label { font-weight: 500; color: #6c757d; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
      .detail-value { font-weight: 600; color: #030303; font-size: 16px; text-align: right; }
      .detail-value.highlight { color: #00D4FF; }
      .cta-button { display: inline-block; background: #00D4FF; color: #030303; padding: 16px 32px; border-radius: 8px; font-weight: 600; font-size: 16px; text-decoration: none; text-align: center; }
      .footer { background: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef; }
      .footer-text { color: #6c757d; font-size: 14px; }
      .footer-links { margin-top: 16px; }
      .footer-links a { color: #00D4FF; text-decoration: none; margin: 0 12px; font-size: 14px; }
      .reference-box { background: #030303; color: #00D4FF; padding: 16px; border-radius: 8px; text-align: center; font-family: monospace; font-size: 16px; font-weight: 600; letter-spacing: 1px; margin-bottom: 24px; }
      @media (max-width: 480px) {
        .content { padding: 24px 20px; }
        .header { padding: 30px 20px; }
        .detail-row { flex-direction: column; gap: 4px; }
        .detail-value { text-align: left; }
      }
    </style>
  `;
}

function patientConfirmationTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Appointment Request Received - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">Appointment Request Received</h1>
          <p class="message">Dear ${data.patientName},</p>
          <p class="message">
            Thank you for booking an appointment with Dr. Saurabh Biswas. We have received your
            request and it is currently <strong>pending confirmation</strong>. The clinic will
            confirm your slot shortly by email.
          </p>
          
          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>
          
          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Doctor</span>
              <span class="detail-value highlight">${data.doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Appointment Type</span>
              <span class="detail-value">${data.type}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Location</span>
              <span class="detail-value">${data.clinicInfo}</span>
            </div>
            ${
              data.reason
                ? `
            <div class="detail-row">
              <span class="detail-label">Reason</span>
              <span class="detail-value">${data.reason}</span>
            </div>
            `
                : ''
            }
          </div>

          <p class="message">
            <strong>Next steps:</strong> The clinic will confirm your appointment shortly.
            Please keep your phone and email handy — you will receive a confirmation with all
            details once approved.
          </p>

          <p class="message">
            Need to reschedule or cancel? Please contact us at least 24 hours in advance.
          </p>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/book-appointment?ref=${data.bookingReference}" class="cta-button">
              Manage Appointment
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/privacy">Privacy Policy</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function doctorNotificationTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Appointment - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">New Appointment Booked</h1>
          <p class="message">A new appointment has been scheduled:</p>
          
          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>
          
          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Patient</span>
              <span class="detail-value highlight">${data.patientName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Phone</span>
              <span class="detail-value">${data.patientPhone}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Email</span>
              <span class="detail-value">${data.patientEmail}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Appointment Type</span>
              <span class="detail-value">${data.type}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Reason</span>
              <span class="detail-value">${data.reason || 'Not specified'}</span>
            </div>
          </div>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/admin/appointments" class="cta-button">
              View in Dashboard
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Admin Notification</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function sendPatientConfirmationEmail(
  data: AppointmentEmailData
): Promise<{ success: boolean; error?: string }> {
  if (!process.env['RESEND_API_KEY']) {
    console.warn('Resend API key not configured');
    return { success: false, error: 'Email service not configured' };
  }

  try {
    const resend = getResendClient();
    const result = await resend.emails.send({
      from: `Dr. Saurabh Biswas <${FROM_EMAIL}>`,
      to: data.patientEmail,
      subject: `Appointment Request Received - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`,
      html: patientConfirmationTemplate(data),
    });

    if (result.error) {
      console.error('Resend error:', result.error);
      return { success: false, error: result.error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Email send failed:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function sendDoctorNotificationEmail(
  data: AppointmentEmailData
): Promise<{ success: boolean; error?: string }> {
  if (!process.env['RESEND_API_KEY']) {
    console.warn('Resend API key not configured');
    return { success: false, error: 'Email service not configured' };
  }

  try {
    const resend = getResendClient();
    const result = await resend.emails.send({
      from: `Dr. Saurabh Biswas <${FROM_EMAIL}>`,
      to: DOCTOR_EMAIL,
      subject: `New Appointment: ${data.patientName} - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`,
      html: doctorNotificationTemplate(data),
    });

    if (result.error) {
      console.error('Resend error:', result.error);
      return { success: false, error: result.error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Email send failed:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function sendAppointmentEmails(data: AppointmentEmailData): Promise<{
  patient: { success: boolean; error?: string };
  doctor: { success: boolean; error?: string };
}> {
  const [patientResult, doctorResult] = await Promise.allSettled([
    sendPatientConfirmationEmail(data),
    sendDoctorNotificationEmail(data),
  ]);

  return {
    patient:
      patientResult.status === 'fulfilled'
        ? patientResult.value
        : { success: false, error: patientResult.reason?.message },
    doctor:
      doctorResult.status === 'fulfilled'
        ? doctorResult.value
        : { success: false, error: doctorResult.reason?.message },
  };
}

// ---------- Status Change Templates ----------

function appointmentConfirmedPatientTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Appointment Confirmed - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">Appointment Confirmed</h1>
          <p class="message">Dear ${data.patientName},</p>
          <p class="message">Great news! Your appointment has been <strong>confirmed</strong> by the doctor.</p>
          
          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>
          
          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Doctor</span>
              <span class="detail-value highlight">${data.doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Appointment Type</span>
              <span class="detail-value">${data.type}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Location</span>
              <span class="detail-value">${data.clinicInfo}</span>
            </div>
          </div>

          <p class="message">
            <strong>Please arrive 10 minutes before your scheduled time.</strong>
            ${data.type.toLowerCase().includes('video') ? 'For video consultations, you will receive a meeting link 15 minutes prior to your appointment.' : ''}
          </p>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/book-appointment?ref=${data.bookingReference}" class="cta-button">
              View Appointment
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function appointmentCancelledPatientTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Appointment Cancelled - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">Appointment Cancelled</h1>
          <p class="message">Dear ${data.patientName},</p>
          <p class="message">We regret to inform you that your appointment has been <strong>cancelled</strong>.</p>
          
          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>
          
          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Type</span>
              <span class="detail-value">${data.type}</span>
            </div>
          </div>

          <p class="message">
            If you believe this was a mistake or you would like to reschedule, please contact us.
          </p>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/?book=1#contact" class="cta-button">
              Book Again
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function appointmentCompletedPatientTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Appointment Complete - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">Appointment Complete</h1>
          <p class="message">Dear ${data.patientName},</p>
          <p class="message">Your appointment with <strong>${data.doctorName}</strong> has been marked as <strong>completed</strong>.</p>
          
          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>
          
          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Doctor</span>
              <span class="detail-value highlight">${data.doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
          </div>

          <p class="message">
            Thank you for visiting us. If you have any questions about your treatment or need a follow-up,
            please don&apos;t hesitate to reach out.
          </p>

          <p class="message">
            We&apos;d appreciate it if you could share your experience by leaving a review on our website.
          </p>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}#testimonials" class="cta-button">
              Leave a Review
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function appointmentRejectedPatientTemplate(data: AppointmentEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Appointment Not Available - Dr. Saurabh Biswas Cardiology</title>
      ${getEmailStyles()}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo"><img src="${IMAGES.logo}" alt="Dr. Saurabh Biswas" width="220" height="120" /></div>
        </div>
        <div class="content">
          <h1 class="greeting">Appointment Not Available</h1>
          <p class="message">Dear ${data.patientName},</p>
          <p class="message">
            We regret to inform you that your requested slot is no longer available. There is no
            open appointment matching the time you selected — please try a different date or time.
          </p>

          <div class="reference-box">Booking Reference: ${data.bookingReference}</div>

          <div class="details-card">
            <div class="detail-row">
              <span class="detail-label">Date Requested</span>
              <span class="detail-value">${formatEmailDate(data.date)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Time Requested</span>
              <span class="detail-value">${formatEmailTime(data.time)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Type</span>
              <span class="detail-value">${data.type}</span>
            </div>
          </div>

          <p class="message">
            No worries — we regularly have fresh slots available. Please book a new appointment on
            the dates the doctor is available.
          </p>

          <div style="text-align: center; margin-top: 40px;">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}/?book=1#contact" class="cta-button">
              Book Another Slot
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${process.env['NEXT_PUBLIC_SITE_URL']}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

export type AppointmentStatus =
  'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled' | 'rejected';

function getStatusTemplate(status: AppointmentStatus, data: AppointmentEmailData): string | null {
  switch (status) {
    case 'confirmed':
      return appointmentConfirmedPatientTemplate(data);
    case 'cancelled':
      return appointmentCancelledPatientTemplate(data);
    case 'completed':
      return appointmentCompletedPatientTemplate(data);
    case 'rejected':
      return appointmentRejectedPatientTemplate(data);
    default:
      return null;
  }
}

function getStatusSubject(status: AppointmentStatus, data: AppointmentEmailData): string {
  switch (status) {
    case 'confirmed':
      return `Appointment Confirmed - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`;
    case 'cancelled':
      return `Appointment Cancelled - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`;
    case 'completed':
      return `Appointment Complete - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`;
    case 'rejected':
      return `Appointment Not Available - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`;
    default:
      return `Appointment Update - ${data.bookingReference} | Dr. Saurabh Biswas Cardiology`;
  }
}

export async function sendStatusChangeEmail(
  status: AppointmentStatus,
  data: AppointmentEmailData
): Promise<{ success: boolean; error?: string }> {
  if (!process.env['RESEND_API_KEY']) {
    console.warn('Resend API key not configured');
    return { success: false, error: 'Email service not configured' };
  }

  const html = getStatusTemplate(status, data);
  if (!html) return { success: true };

  try {
    const resend = getResendClient();
    const result = await resend.emails.send({
      from: `Dr. Saurabh Biswas <${FROM_EMAIL}>`,
      to: data.patientEmail,
      subject: getStatusSubject(status, data),
      html,
    });

    if (result.error) {
      console.error('Resend error:', result.error);
      return { success: false, error: result.error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Email send failed:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
