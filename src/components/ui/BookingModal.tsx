'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  Clock,
  CheckCircle,
  ArrowRight,
  User,
  Phone,
  Mail,
  ShieldAlert,
} from 'lucide-react';
import { siteData } from '@/data/siteData';
import { toDateStr } from '@/lib/utils';

// 1. Availability Hook — fetches real open slots for a date from the API
export interface AvailableSlot {
  time: string;
  formatted: string;
  available: boolean;
}

export function useAvailability(date: string) {
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    if (!date) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSlots([]);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    // Clear stale slots immediately so a booked slot from the previously
    // selected date can never be tapped while this date's data is loading.
    setSlots([]);

    fetch(`/api/availability?date=${encodeURIComponent(date)}`)
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        if (json.success) {
          setSlots(
            (json.data?.slots || []).map(
              (s: { time: string; formatted: string; available?: boolean }) => ({
                time: s.time,
                formatted: s.formatted,
                available: s.available !== false,
              })
            )
          );
        } else {
          setError(json.error || 'Failed to load available slots');
          setSlots([]);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Failed to load available slots. Please try again.');
          setSlots([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  return { slots, loading, error };
}

// 2. Booking Submission Hook — POSTs to the real booking API
export function useCreateBooking() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createBooking = async (bookingData: {
    name: string;
    phone: string;
    email: string;
    notes: string;
    specialty: string;
    appointmentType: 'in-person' | 'video' | 'follow-up';
    date: string;
    time: string;
  }) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentType: bookingData.appointmentType,
          date: bookingData.date,
          time: bookingData.time,
          patient: {
            name: bookingData.name,
            email: bookingData.email,
            phone: bookingData.phone,
          },
          reason: [bookingData.specialty, bookingData.notes].filter(Boolean).join(' — '),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        return { success: false, error: json.error || 'Failed to book appointment' };
      }
      return {
        success: true,
        bookingReference: json.data?.bookingReference as string | undefined,
        notifications: json.notifications as
          { patientEmail?: boolean; doctorEmail?: boolean } | undefined,
      };
    } catch {
      return { success: false, error: 'Failed to book appointment. Please try again.' };
    } finally {
      setIsSubmitting(false);
    }
  };

  return { createBooking, isSubmitting };
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialReason?: string;
}

const generateAvailableDates = () => {
  const dates: { dateStr: string; display: string; raw: Date }[] = [];
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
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

  let count = 0;
  let offset = 1;

  while (count < 6) {
    const d = new Date();
    d.setDate(d.getDate() + offset);

    if (d.getDay() !== 0) {
      // Exclude Sunday
      const dateStr = toDateStr(d);
      const dayName = daysOfWeek[d.getDay()] || '';
      const monthName = months[d.getMonth()] || '';
      const display = `${dayName}, ${monthName} ${d.getDate()}`;
      dates.push({ dateStr, display, raw: d });
      count++;
    }
    offset++;
  }
  return dates;
};

function useAvailableDates(isOpen: boolean) {
  const [dates, setDates] = useState<
    { dateStr: string; display: string; raw: Date; day: number }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    (async () => {
      const build = (
        entries: { date: string; display: string; slotCount: number }[]
      ): { dateStr: string; display: string; raw: Date; day: number }[] =>
        entries.slice(0, 8).map((e) => {
          const d = new Date(`${e.date}T00:00:00`);
          return { dateStr: e.date, display: e.display, raw: d, day: d.getDay() };
        });

      // Fallback generator used only when the API is unreachable. Excludes
      // Sundays AND the admin-off days when they can be fetched.
      const fallback = async (): Promise<
        { dateStr: string; display: string; raw: Date; day: number }[]
      > => {
        let offDays: string[] = [];
        try {
          const res = await fetch('/api/availability', { cache: 'no-store' });
          const json = await res.json();
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          offDays = Array.isArray((json as any)?.data?.offDays)
            ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (json as any).data.offDays.map((o: string) => String(o))
            : [];
        } catch {
          offDays = [];
        }
        return generateAvailableDates()
          .filter((d) => !offDays.includes(d.dateStr))
          .map((d) => ({ ...d, day: d.raw.getDay() }));
      };

      try {
        const res = await fetch('/api/availability?upcoming=1&days=7', { cache: 'no-store' });
        const json = await res.json();
        if (cancelled) return;
        if (json.success) {
          const entries = (json.data?.upcoming || []) as {
            date: string;
            display: string;
            slotCount: number;
          }[];

          const offDays = (
            Array.isArray((json as any).data?.offDays)
              ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (json as any).data.offDays.map((o: string) => String(o))
              : []
          ) as string[];

          setDates(build(entries).filter((d) => !offDays.includes(d.dateStr)));
        } else {
          setDates(await fallback());
        }
      } catch {
        if (!cancelled) setDates(await fallback());
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  return { dates, loading };
}

export function BookingModal({ isOpen, onClose, initialReason = '' }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedAppointmentType, setSelectedAppointmentType] = useState<
    'in-person' | 'video' | 'follow-up'
  >('in-person');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDisplayTime, setSelectedDisplayTime] = useState('');
  const [bookingReference, setBookingReference] = useState('');
  const [emailStatus, setEmailStatus] = useState<'ok' | 'failed' | 'unknown'>('unknown');

  const [patientDetails, setPatientDetails] = useState({
    name: '',
    phone: '',
    email: '',
    status: 'new' as 'new' | 'existing',
    notes: initialReason || '',
  });

  const [validationError, setValidationError] = useState('');

  const { slots, loading: slotsLoading, error: slotsError } = useAvailability(selectedDate);
  const { createBooking, isSubmitting } = useCreateBooking();
  const { dates: availableDates, loading: datesLoading } = useAvailableDates(isOpen);
  const modalRef = useRef<HTMLDivElement>(null);

  // Esc-to-close listener & Focus Trapping
  useEffect(() => {
    if (!isOpen) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStep(1);

    setValidationError('');

    setPatientDetails((prev) => ({ ...prev, notes: initialReason || '' }));
    setEmailStatus('unknown');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();

      // Focus Trap
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button, textarea, input, select, [tabindex="0"]'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const closeBtn = modalRef.current?.querySelector('.close-btn') as HTMLElement;
      closeBtn?.focus();
    }, 100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, initialReason]);

  const validateDetails = () => {
    if (!patientDetails.name.trim()) return "Please enter the patient's full name.";

    // Simple phone validator (e.g. +91 98300 12345 or similar)
    const phoneRegex = /^\+?[0-9\s\-]{10,15}$/;
    if (!phoneRegex.test(patientDetails.phone.trim())) {
      return 'Please enter a valid phone number containing 10-15 digits.';
    }

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(patientDetails.email)) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedSpecialty) {
        setValidationError('Please select a clinical focus specialty.');
        return;
      }
      setValidationError('');
      setStep(2);
    } else if (step === 2) {
      if (!selectedDate || !selectedTime) {
        setValidationError('Please select a preferred date and time slot.');
        return;
      }

      const stillOpen = slots.some((s) => s.time === selectedTime && s.available);
      if (!stillOpen) {
        setValidationError('That time slot is no longer available. Please pick an open slot.');
        return;
      }

      setValidationError('');
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateDetails();
    if (error) {
      setValidationError(error);
      return;
    }

    setValidationError('');

    try {
      const res = await createBooking({
        ...patientDetails,
        specialty: selectedSpecialty,
        appointmentType: selectedAppointmentType,
        date: selectedDate,
        time: selectedTime,
      });

      if (res.success) {
        setBookingReference(res.bookingReference || '');
        setEmailStatus(res.notifications?.patientEmail === false ? 'failed' : 'ok');
        setStep(4);
      } else {
        setValidationError(res.error || 'Failed to book appointment. Please try again.');
      }
    } catch (err) {
      setValidationError('Failed to book appointment. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex justify-center overflow-y-auto p-4 py-4 sm:items-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="pointer-events-auto fixed inset-0 bg-[#000000eb] backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-dark-panel border-dark-border font-body pointer-events-auto relative z-10 my-auto w-full max-w-xl overflow-hidden rounded-xl border text-xs text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header */}
            <div className="border-dark-border flex items-center justify-between border-b px-6 py-4">
              <h2
                id="modal-title"
                className="font-display text-dark-text-secondary font-mono text-[12px] tracking-widest uppercase"
              >
                CLINICAL APPOINTMENT SCHEDULER
              </h2>
              <button
                onClick={onClose}
                className="close-btn text-dark-text-secondary hover:text-accent hover:bg-dark-bg rounded-full p-1.5 transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Progress line */}
            {step < 4 && (
              <div className="bg-dark-bg relative flex h-[2px]">
                <div
                  className="bg-accent absolute top-0 bottom-0 left-0 transition-all duration-300"
                  style={{ width: `${(step - 1) * 33.3}%` }}
                />
              </div>
            )}

            {/* Content Body */}
            <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto p-6 md:max-h-[calc(100dvh-10rem)] md:p-8">
              {validationError && (
                <div className="bg-accent/10 border-accent/20 mb-5 flex items-start gap-3 rounded border p-3.5 text-[11px] text-white">
                  <ShieldAlert className="text-accent mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* STEP 1: Specialty Selection */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-white uppercase">
                      Select Clinical Focus
                    </h3>
                    <p className="text-dark-text-secondary text-[11px] font-light">
                      Specify the primary reason for scheduling this cardiovascular consultation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {[
                      {
                        label: 'Clinical Cardiology Consultation (Initial / Ref)',
                        type: 'in-person' as const,
                      },
                      { label: 'Video Consultation (Secure Online)', type: 'video' as const },
                    ].map((spec) => (
                      <button
                        key={spec.label}
                        onClick={() => {
                          setSelectedSpecialty(spec.label);
                          setSelectedAppointmentType(spec.type);
                          setValidationError('');
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-5 py-4 text-left font-mono text-[11px] font-bold tracking-wider uppercase transition-all ${
                          selectedSpecialty === spec.label
                            ? 'bg-accent/5 border-accent text-white'
                            : 'bg-dark-bg border-dark-border hover:border-dark-text-secondary/35 text-dark-text-secondary hover:text-white'
                        }`}
                      >
                        <span>{spec.label}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 ${selectedSpecialty === spec.label ? 'text-accent' : 'text-transparent'}`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={handleNextStep}
                      className="bg-accent hover:bg-accent-hover flex items-center gap-1.5 rounded-full px-6 py-3 font-mono text-[11px] font-bold tracking-widest text-white transition-all"
                    >
                      CHOOSE TIME SLOT <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Slot Selection */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display flex items-center gap-2 text-base font-bold text-white uppercase">
                      <Calendar className="text-accent h-4 w-4" />
                      Select Date & Time Slot
                    </h3>
                    <p className="text-dark-text-secondary text-[11px] font-light">
                      All slot hours are configured in clinic local time:{' '}
                      <span className="text-accent font-mono font-bold">ASIA/KOLKATA (IST)</span>.
                    </p>
                  </div>

                  {/* Date Grid */}
                  <div className="space-y-2">
                    <label className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase">
                      AVAILABLE DAYS (DOCTOR&apos;S SCHEDULE)
                    </label>
                    {datesLoading ? (
                      <p className="text-dark-text-secondary/60 bg-dark-bg border-dark-border rounded-lg border px-3 py-2.5 text-[12px]">
                        Loading available days...
                      </p>
                    ) : availableDates.length === 0 ? (
                      <p className="text-dark-text-secondary/60 bg-dark-bg border-dark-border rounded-lg border px-3 py-2.5 text-[12px]">
                        No dates are available right now — the doctor may be booked or off. Please
                        check back soon.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {availableDates.map((item) => (
                          <button
                            key={item.dateStr}
                            onClick={() => {
                              setSelectedDate(item.dateStr);
                              setSelectedTime('');
                              setSelectedDisplayTime('');
                              setValidationError('');
                            }}
                            className={`cursor-pointer rounded-lg border px-3 py-3 text-center font-mono text-[11px] font-bold tracking-wider transition-all ${
                              selectedDate === item.dateStr
                                ? 'bg-accent/5 border-accent text-white'
                                : 'bg-dark-bg border-dark-border hover:border-dark-text-secondary/20 text-dark-text-secondary hover:text-white'
                            }`}
                          >
                            {item.display.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Time Slot Grid */}
                  {selectedDate && (
                    <div className="animate-in fade-in space-y-2 pt-2 duration-300">
                      <label className="text-dark-text-secondary block flex items-center justify-between font-mono text-[11px] font-bold tracking-wider uppercase">
                        <span>TIME SLOTS (IST)</span>
                        {slotsLoading && (
                          <span className="text-accent animate-pulse text-[12px]">CHECKING...</span>
                        )}
                      </label>
                      {slotsError ? (
                        <p className="text-accent bg-accent/5 border-accent/20 rounded-lg border px-3 py-2.5 text-[12px]">
                          {slotsError}
                        </p>
                      ) : slots.length === 0 ? (
                        !slotsLoading && (
                          <p className="text-dark-text-secondary/60 bg-dark-bg border-dark-border rounded-lg border px-3 py-2.5 text-[12px]">
                            No open slots on this day. Please pick another date.
                          </p>
                        )
                      ) : (
                        <>
                          {slots.filter((s) => s.available).length === 0 && (
                            <p className="text-accent bg-accent/5 border-accent/20 rounded-lg border px-3 py-2.5 text-[12px]">
                              All slots on this day are already booked. Please pick another date.
                            </p>
                          )}
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                            {slots.map((slot) => {
                              const isSelected = selectedTime === slot.time;
                              const isTaken = !slot.available;

                              return (
                                <button
                                  key={slot.time}
                                  disabled={isTaken}
                                  aria-disabled={isTaken}
                                  title={
                                    isTaken ? `${slot.formatted} — already booked` : slot.formatted
                                  }
                                  onClick={() => {
                                    setSelectedTime(slot.time);
                                    setSelectedDisplayTime(slot.formatted);
                                    setValidationError('');
                                  }}
                                  className={`rounded-lg border px-1 py-2.5 text-center font-mono text-[12px] font-bold transition-all ${
                                    isSelected
                                      ? 'bg-accent/5 border-accent text-white'
                                      : isTaken
                                        ? 'border-dark-border bg-dark-bg text-dark-text-secondary/35 cursor-not-allowed line-through opacity-60'
                                        : 'bg-dark-bg border-dark-border text-dark-text-secondary hover:border-dark-text-secondary/30 cursor-pointer hover:text-white'
                                  }`}
                                >
                                  {slot.formatted}
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-dark-text-secondary/70 pt-1 text-[10px] font-light">
                            Slots shown with a strikethrough are already booked by another patient
                            and cannot be selected.
                          </p>
                        </>
                      )}
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={() => setStep(1)}
                      className="border-dark-border text-dark-text-secondary rounded-full border px-5 py-2.5 font-mono text-[11px] font-bold hover:text-white"
                    >
                      BACK
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="bg-accent hover:bg-accent-hover flex items-center gap-1.5 rounded-full px-6 py-3 font-mono text-[11px] font-bold tracking-widest text-white transition-all"
                    >
                      PATIENT DETAILS <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Patient Details Form */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display flex items-center gap-2 text-base font-bold text-white uppercase">
                      <User className="text-accent h-4 w-4" />
                      Patient Information
                    </h3>
                    <p className="text-dark-text-secondary text-[11px] font-light">
                      Please enter demographic and contact details. Slot will be locked for
                      checkout.
                    </p>
                  </div>

                  {/* Summary bar */}
                  <div className="bg-dark-bg border-dark-border text-dark-text-secondary space-y-1 rounded-lg border p-3 font-mono text-[12px]">
                    <p>
                      <span className="font-bold text-white">SPECIALTY:</span>{' '}
                      {selectedSpecialty.toUpperCase()}
                    </p>
                    <p>
                      <span className="font-bold text-white">APPOINTMENT:</span> {selectedDate} @{' '}
                      {selectedDisplayTime || selectedTime} (IST)
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label
                          htmlFor="name"
                          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
                        >
                          FULL NAME <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={patientDetails.name}
                          onChange={(e) =>
                            setPatientDetails((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="Full Name"
                          className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="status"
                          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
                        >
                          PATIENT STATUS
                        </label>
                        <select
                          id="status"
                          value={patientDetails.status}
                          onChange={(e) =>
                            setPatientDetails((p) => ({
                              ...p,
                              status: e.target.value as 'new' | 'existing',
                            }))
                          }
                          className="bg-dark-bg border-dark-border focus:border-accent text-dark-text-secondary w-full rounded-lg border px-4 py-2.5 text-xs focus:outline-none"
                        >
                          <option value="new">New Patient</option>
                          <option value="existing">Existing Patient</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label
                          htmlFor="phone"
                          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
                        >
                          PHONE NUMBER <span className="text-accent">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={patientDetails.phone}
                          onChange={(e) =>
                            setPatientDetails((p) => ({ ...p, phone: e.target.value }))
                          }
                          placeholder="+91 98300 12345"
                          className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="email"
                          className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
                        >
                          EMAIL ADDRESS <span className="text-accent">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={patientDetails.email}
                          onChange={(e) =>
                            setPatientDetails((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="email@example.com"
                          className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="notes"
                        className="text-dark-text-secondary block font-mono text-[11px] font-bold tracking-wider uppercase"
                      >
                        SYMPTOMS / CLINICAL NOTES
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={patientDetails.notes}
                        onChange={(e) =>
                          setPatientDetails((p) => ({ ...p, notes: e.target.value }))
                        }
                        placeholder="Briefly describe your cardiac symptoms or history..."
                        className="bg-dark-bg border-dark-border focus:border-accent w-full rounded-lg border px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border-dark-border text-dark-text-secondary rounded-full border px-5 py-2.5 font-mono text-[11px] font-bold hover:text-white"
                    >
                      BACK
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-accent hover:bg-accent-hover flex cursor-pointer items-center gap-1.5 rounded-full px-6 py-3 font-mono text-[11px] font-bold tracking-widest text-white transition-all"
                    >
                      {isSubmitting ? 'REGISTERING...' : 'CONFIRM APPOINTMENT'}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: Success confirmation screen */}
              {step === 4 && (
                <div className="animate-in scale-in flex flex-col items-center space-y-6 py-6 text-center duration-300">
                  <div className="bg-accent/10 text-accent flex h-14 w-14 items-center justify-center rounded-full">
                    <CheckCircle className="h-7 w-7" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-extrabold tracking-wider text-white uppercase">
                      APPOINTMENT REQUESTED
                    </h3>
                    <p className="text-dark-text-secondary max-w-sm text-xs leading-relaxed font-light">
                      Thank you, <strong>{patientDetails.name}</strong>. Your slot on{' '}
                      <strong>
                        {selectedDate} @ {selectedDisplayTime || selectedTime}
                      </strong>{' '}
                      has been received. The clinic will confirm shortly.
                    </p>
                    <div className="bg-dark-bg border-dark-border text-dark-text-secondary mx-auto max-w-sm space-y-1.5 rounded-lg border p-3 pt-3 text-left font-mono text-[12px]">
                      <p>
                        <span className="font-bold text-white">STATUS:</span> PENDING CONFIRMATION
                      </p>
                      {bookingReference && (
                        <p>
                          <span className="font-bold text-white">BOOKING REF:</span>{' '}
                          <span className="text-accent">{bookingReference}</span>
                        </p>
                      )}
                      <p>
                        <span className="font-bold text-white">COMMUNICATION:</span>{' '}
                        <span
                          className={emailStatus === 'failed' ? 'text-amber-400' : 'text-accent'}
                        >
                          {emailStatus === 'failed'
                            ? 'EMAIL FAILED — CHECK SPAM OR CONTACT CLINIC'
                            : 'EMAIL DISPATCHED'}
                        </span>
                      </p>
                      <p>
                        <span className="font-bold text-white">TIMEZONE:</span> Asia/Kolkata (IST)
                      </p>
                    </div>
                  </div>

                  {emailStatus === 'failed' && (
                    <p className="max-w-sm rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs leading-relaxed text-amber-200/90">
                      Your slot is booked, but the confirmation email could not be dispatched right
                      now. Please note your booking reference above, or call the clinic to confirm.
                    </p>
                  )}

                  <div className="border-dark-border flex w-full justify-center border-t pt-6">
                    <button
                      onClick={onClose}
                      className="border-dark-border text-dark-text-secondary rounded-full border px-6 py-2.5 font-mono text-[11px] font-bold hover:text-white"
                    >
                      RETURN TO PRACTICE PAGE
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
