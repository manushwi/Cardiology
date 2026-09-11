import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { APPOINTMENT_TYPES as APPOINTMENT_TYPES_CONST } from '@/lib/constants';

export const APPOINTMENT_TYPES = APPOINTMENT_TYPES_CONST;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  });
}

export function toDateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function formatTime(time: string): string {
  const parts = time.split(':');
  const hours = parts[0] || '0';
  const minutes = parts[1] || '00';
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Normalizes any Supabase TIME value ("09:00:00") to the slot format ("09:00").
export function normalizeTime(time: string): string {
  return time.slice(0, 5);
}

export function formatDateTime(date: string, time: string): string {
  return `${formatDate(date)} at ${formatTime(time)}`;
}

export function generateBookingReference(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `NBM-${timestamp}-${random}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function retry<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  return fn().catch((err) => {
    if (retries <= 0) throw err;
    return sleep(delay).then(() => retry(fn, retries - 1, delay * 2));
  });
}

export function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function isValidPhone(phone: string): boolean {
  const re = /^\+?[\d\s\-\(\)]{10,}$/;
  return re.test(phone);
}

export function getTimeSlots(startTime: string, endTime: string, duration: number): string[] {
  const slots: string[] = [];
  const startParts = startTime.split(':');
  const endParts = endTime.split(':');
  const startHour = parseInt(startParts[0] || '0', 10);
  const startMin = parseInt(startParts[1] || '0', 10);
  const endHour = parseInt(endParts[0] || '0', 10);
  const endMin = parseInt(endParts[1] || '0', 10);

  let current = startHour * 60 + startMin;
  const end = endHour * 60 + endMin;

  while (current + duration <= end) {
    const hour = Math.floor(current / 60);
    const min = current % 60;
    slots.push(`${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`);
    current += duration;
  }

  return slots;
}

export function getAvailableSlots(
  date: string,
  offDays: string[],
  schedule: { start_time: string; end_time: string; slot_duration: number },
  existingAppointments: { appointment_time: string; status?: string }[]
): string[] {
  if (offDays.includes(date)) {
    return [];
  }

  const allSlots = getTimeSlots(schedule.start_time, schedule.end_time, schedule.slot_duration);
  const bookedTimes = new Set(
    existingAppointments
      .filter((a) => a.status !== 'cancelled' && a.status !== 'rejected')
      .map((a) => normalizeTime(a.appointment_time))
  );

  return allSlots.filter((slot) => !bookedTimes.has(slot));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'warning',
    confirmed: 'success',
    rescheduled: 'info',
    completed: 'primary',
    cancelled: 'error',
  };
  return colors[status] || 'default';
}

export function getAppointmentTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    'in-person': 'In-Person Consultation',
    video: 'Video Consultation',
    'follow-up': 'Follow-up Consultation',
  };
  return labels[type] || type;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
