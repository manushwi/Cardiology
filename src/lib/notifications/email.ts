import { Resend } from 'resend';
import { IMAGES } from '@/lib/imagekit';

function getResendClient() {
  return new Resend(process.env['RESEND_API_KEY']!);
}

const FROM_EMAIL = process.env['EMAIL_FROM'] || 'no-reply@dr.saurabhbiswas.com';
const DOCTOR_EMAIL = process.env['EMAIL_DOCTOR'] || 'doctors.beyond.medicine.india@gmail.com';

// Base URL for links inside emails (dashboard, booking, website). Falls back to
// the production domain so emails never render "undefined/..." links. Set
// NEXT_PUBLIC_SITE_URL on Vercel to control this.
const SITE_URL = (process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com').replace(
  /\/+$/,
  ''
);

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
      :root { color-scheme: dark; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #E8EFFA; background: #04060C; color-scheme: dark; -webkit-font-smoothing: antialiased; }
      .container { max-width: 620px; margin: 0 auto; background: #071020; border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; overflow: hidden; box-shadow: 0 48px 96px -48px rgba(0,0,0,0.9); }
      .header { background: radial-gradient(120% 150% at 50% 0%, #0D1B30 0%, #0A1424 45%, #071020 100%); border-bottom: 1px solid rgba(255,255,255,0.06); box-shadow: inset 0 4px 0 0 #00D4FF; padding: 46px 30px 40px; text-align: center; }
      .logo { display: inline-block; line-height: 0; }
      .logo img { width: 150px; height: auto; border-radius: 12px; box-shadow: 0 16px 40px -16px rgba(0,212,255,0.5); }
      .brand-line { margin-top: 16px; color: #7FD4FF; font-size: 12px; letter-spacing: 3.5px; text-transform: uppercase; font-weight: 600; }
      .content { padding: 38px 32px 44px; }
      .eyebrow { color: #00D4FF; font-size: 11px; font-weight: 700; letter-spacing: 2.6px; text-transform: uppercase; margin-bottom: 10px; }
      .greeting { font-size: 26px; font-weight: 700; letter-spacing: -0.01em; color: #FFFFFF; margin-bottom: 6px; }
      .message { font-size: 15px; color: #A7B6CC; margin: 12px 0 0; line-height: 1.75; }
      .message strong { color: #EFF5FF; font-weight: 600; }
      .details-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 6px 20px; margin: 26px 0; }
      .detail-row { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; padding: 13px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
      .detail-row:last-child { border-bottom: none; }
      .detail-label { color: #8FA3BF; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.3px; padding-top: 3px; white-space: nowrap; }
      .detail-value { color: #EAF2FB; font-size: 15px; font-weight: 600; text-align: right; }
      .detail-value.highlight { color: #4FD8FF; }
      .reference-box { background: linear-gradient(135deg, rgba(0,212,255,0.14) 0%, rgba(46,111,158,0.14) 100%); border: 1px solid rgba(0,212,255,0.35); color: #62E7FF; padding: 15px 18px; border-radius: 12px; text-align: center; font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace; font-size: 15px; font-weight: 700; letter-spacing: 1.2px; margin: 4px 0 8px; }
      .cta-wrap { text-align: center; margin-top: 38px; }
      .cta-button { display: inline-block; background: linear-gradient(135deg, #00D4FF 0%, #2E6F9E 100%); color: #04121B; padding: 15px 36px; border-radius: 12px; font-weight: 700; font-size: 15px; text-decoration: none; text-align: center; box-shadow: 0 16px 36px -14px rgba(0,212,255,0.55); }
      .footer { background: rgba(255,255,255,0.02); border-top: 1px solid rgba(255,255,255,0.06); padding: 28px 30px 30px; text-align: center; }
      .footer-text { color: #6B7C96; font-size: 13px; }
      .footer-links { margin-top: 14px; font-size: 13px; }
      .footer-links a { color: #00D4FF; text-decoration: none; margin: 0 14px; }
      @media (max-width: 480px) {
        .container { border-radius: 12px; }
        .content { padding: 28px 20px 34px; }
        .header { padding: 34px 20px 30px; }
        .detail-row { flex-direction: column; gap: 6px; }
        .detail-value { text-align: left; }
        .greeting { font-size: 22px; }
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Patient Confirmation</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}/book-appointment?ref=${data.bookingReference}" class="cta-button">
              Manage Appointment
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${SITE_URL}">Website</a>
            <a href="mailto:${FROM_EMAIL}">Contact</a>
            <a href="${SITE_URL}/privacy">Privacy Policy</a>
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Team Notification</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}/admin/appointments" class="cta-button">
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Booking Confirmed</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}/book-appointment?ref=${data.bookingReference}" class="cta-button">
              View Appointment
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${SITE_URL}">Website</a>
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Booking Cancelled</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}/?book=1#contact" class="cta-button">
              Book Again
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${SITE_URL}">Website</a>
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Visit Completed</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}#testimonials" class="cta-button">
              Leave a Review
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${SITE_URL}">Website</a>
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
          <p class="brand-line">Dr. Saurabh Biswas &middot; Cardiology</p>
        </div>
        <div class="content">
          <p class="eyebrow">Slot Not Available</p>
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

          <div class="cta-wrap">
            <a href="${SITE_URL}/?book=1#contact" class="cta-button">
              Book Another Slot
            </a>
          </div>
        </div>
        <div class="footer">
          <p class="footer-text">Dr. Saurabh Biswas - Consultant Interventional Cardiologist</p>
          <div class="footer-links">
            <a href="${SITE_URL}">Website</a>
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
