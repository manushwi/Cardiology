interface AiSensyConfig {
  apiKey: string;
  baseUrl: string;
}

interface WhatsAppTemplateVariables {
  [key: string]: string;
}

interface WhatsAppPayload {
  phone: string;
  template_name: string;
  variables: WhatsAppTemplateVariables;
}

class AiSensyClient {
  private config: AiSensyConfig;

  constructor() {
    this.config = {
      apiKey: process.env['AISENSY_API_KEY']!,
      baseUrl: process.env['AISENSY_BASE_URL'] || 'https://backend.aisensy.com',
    };
  }

  async sendTemplateMessage(payload: WhatsAppPayload): Promise<{ success: boolean; data?: unknown; error?: string }> {
    if (!this.config.apiKey) {
      console.warn('AiSensy API key not configured');
      return { success: false, error: 'AiSensy not configured' };
    }

    try {
      const response = await fetch(`${this.config.baseUrl}/campaign/tpl/${payload.template_name}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: payload.phone,
          variables: payload.variables,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('AiSensy error:', data);
        return { success: false, error: data.message || 'Failed to send WhatsApp message' };
      }

      return { success: true, data };
    } catch (error) {
      console.error('AiSensy request failed:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  async sendPatientConfirmation(
    phone: string,
    data: {
      patientName: string;
      doctorName: string;
      date: string;
      time: string;
      type: string;
      bookingReference: string;
      clinicInfo: string;
    }
  ): Promise<{ success: boolean; error?: string }> {
    const templateName = process.env['AISENSY_TEMPLATE_PATIENT_CONFIRMATION'];
    if (!templateName) {
      return { success: false, error: 'Patient confirmation template not configured' };
    }

    return this.sendTemplateMessage({
      phone: this.formatPhone(phone),
      template_name: templateName,
      variables: {
        '{{1}}': data.patientName,
        '{{2}}': data.doctorName,
        '{{3}}': data.date,
        '{{4}}': data.time,
        '{{5}}': data.type,
        '{{6}}': data.bookingReference,
        '{{7}}': data.clinicInfo,
      },
    });
  }

  async sendDoctorNotification(
    phone: string,
    data: {
      patientName: string;
      patientPhone: string;
      patientEmail: string;
      date: string;
      time: string;
      type: string;
      reason: string;
      bookingReference: string;
    }
  ): Promise<{ success: boolean; error?: string }> {
    const templateName = process.env['AISENSY_TEMPLATE_DOCTOR_NOTIFICATION'];
    if (!templateName) {
      return { success: false, error: 'Doctor notification template not configured' };
    }

    return this.sendTemplateMessage({
      phone: this.formatPhone(phone),
      template_name: templateName,
      variables: {
        '{{1}}': data.patientName,
        '{{2}}': data.patientPhone,
        '{{3}}': data.patientEmail,
        '{{4}}': data.date,
        '{{5}}': data.time,
        '{{6}}': data.type,
        '{{7}}': data.reason,
        '{{8}}': data.bookingReference,
      },
    });
  }

  private formatPhone(phone: string): string {
    let cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      cleaned = cleaned.slice(1);
    }
    if (!cleaned.startsWith('91') && cleaned.length === 10) {
      cleaned = '91' + cleaned;
    }
    return cleaned;
  }
}

export const aiSensy = new AiSensyClient();

export async function sendAppointmentWhatsAppNotifications(appointment: {
  patient_name: string;
  patient_phone: string;
  patient_email: string;
  appointment_date: string;
  appointment_time: string;
  appointment_type: string;
  reason: string;
  booking_reference: string;
  doctor_name: string;
  clinic_info: string;
  doctor_phone: string;
}): Promise<{ patient: { success: boolean; error?: string }; doctor: { success: boolean; error?: string } }> {
  const [patientResult, doctorResult] = await Promise.allSettled([
    aiSensy.sendPatientConfirmation(appointment.patient_phone, {
      patientName: appointment.patient_name,
      doctorName: appointment.doctor_name,
      date: appointment.appointment_date,
      time: appointment.appointment_time,
      type: appointment.appointment_type,
      bookingReference: appointment.booking_reference,
      clinicInfo: appointment.clinic_info,
    }),
    aiSensy.sendDoctorNotification(appointment.doctor_phone, {
      patientName: appointment.patient_name,
      patientPhone: appointment.patient_phone,
      patientEmail: appointment.patient_email,
      date: appointment.appointment_date,
      time: appointment.appointment_time,
      type: appointment.appointment_type,
      reason: appointment.reason,
      bookingReference: appointment.booking_reference,
    }),
  ]);

  return {
    patient: patientResult.status === 'fulfilled' ? patientResult.value : { success: false, error: patientResult.reason?.message },
    doctor: doctorResult.status === 'fulfilled' ? doctorResult.value : { success: false, error: doctorResult.reason?.message },
  };
}