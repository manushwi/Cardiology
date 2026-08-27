'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle, ArrowRight, User, Phone, Mail, ShieldAlert } from 'lucide-react';
import { siteData } from '@/data/siteData';

// 1. Availability Hook Hooking into DB simulation
export function useAvailability() {
  const [lockedSlots, setLockedSlots] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('dr_biswas_booked_slots');
      if (stored) {
        try { return JSON.parse(stored); } catch { return []; }
      }
    }
    return [];
  });

  const timeSlots = [
    { time: '09:00 AM', available: true, utcOffset: '03:30' },
    { time: '09:30 AM', available: true, utcOffset: '04:00' },
    { time: '10:00 AM', available: false, utcOffset: '04:30' },
    { time: '10:30 AM', available: true, utcOffset: '05:00' },
    { time: '11:00 AM', available: true, utcOffset: '05:30' },
    { time: '11:30 AM', available: false, utcOffset: '06:00' },
    { time: '02:00 PM', available: true, utcOffset: '08:30' },
    { time: '02:30 PM', available: true, utcOffset: '09:00' },
    { time: '03:00 PM', available: true, utcOffset: '09:30' },
    { time: '03:30 PM', available: false, utcOffset: '10:00' },
    { time: '04:00 PM', available: true, utcOffset: '10:30' },
    { time: '04:30 PM', available: true, utcOffset: '11:00' },
  ];

  return { timeSlots, lockedSlots, setLockedSlots };
}

// 2. Booking Submission Hook
export function useCreateBooking() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createBooking = async (bookingData: {
    name: string;
    phone: string;
    email: string;
    status: 'new' | 'existing';
    notes: string;
    specialty: string;
    date: string;
    time: string;
  }) => {
    setIsSubmitting(true);
    // Simulate API network call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    return { success: true };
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
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  let count = 0;
  let offset = 1;
  
  while (count < 6) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    
    if (d.getDay() !== 0) { // Exclude Sunday
      const dateStr = d.toISOString().split('T')[0] || '';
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

export function BookingModal({ isOpen, onClose, initialReason = '' }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedUtcTime, setSelectedUtcTime] = useState('');
  
  const [patientDetails, setPatientDetails] = useState({
    name: '',
    phone: '',
    email: '',
    status: 'new' as 'new' | 'existing',
    notes: initialReason || ''
  });

  const [validationError, setValidationError] = useState('');
  
  const { timeSlots, lockedSlots, setLockedSlots } = useAvailability();
  const { createBooking, isSubmitting } = useCreateBooking();
  const modalRef = useRef<HTMLDivElement>(null);
  const availableDates = generateAvailableDates();

  // Esc-to-close listener & Focus Trapping
  useEffect(() => {
    if (!isOpen) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStep(1);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValidationError('');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPatientDetails(prev => ({ ...prev, notes: initialReason || '' }));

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
      return "Please enter a valid phone number containing 10-15 digits.";
    }

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(patientDetails.email)) {
      return "Please enter a valid email address.";
    }
    
    return "";
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedSpecialty) {
        setValidationError("Please select a clinical focus specialty.");
        return;
      }
      setValidationError("");
      setStep(2);
    } else if (step === 2) {
      if (!selectedDate || !selectedTime) {
        setValidationError("Please select a preferred date and time slot.");
        return;
      }
      
      // Check if slot is already booked / locked
      const slotKey = `${selectedDate}_${selectedTime}`;
      if (lockedSlots.includes(slotKey)) {
        setValidationError("This slot has been booked by another patient. Please pick another slot.");
        return;
      }
      
      setValidationError("");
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

    setValidationError("");
    
    // Lock slot validation check before proceeding
    const slotKey = `${selectedDate}_${selectedTime}`;
    const utcDateStr = `${selectedDate}T${selectedUtcTime}Z`; // saved internally as UTC format

    try {
      const res = await createBooking({
        ...patientDetails,
        specialty: selectedSpecialty,
        date: selectedDate,
        time: selectedTime,
      });

      if (res.success) {
        const newLocked = [...lockedSlots, slotKey];
        setLockedSlots(newLocked);
        localStorage.setItem('dr_biswas_booked_slots', JSON.stringify(newLocked));
        setStep(4);
      }
    } catch (err) {
      setValidationError("Failed to book appointment. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#000000eb] backdrop-blur-sm pointer-events-auto"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-dark-panel border border-dark-border rounded-xl shadow-2xl overflow-hidden pointer-events-auto z-10 font-body text-xs text-white"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-dark-border">
              <h2 id="modal-title" className="font-display text-[10px] font-mono tracking-widest text-dark-text-secondary uppercase">
                CLINICAL APPOINTMENT SCHEDULER
              </h2>
              <button
                onClick={onClose}
                className="close-btn p-1.5 text-dark-text-secondary hover:text-accent-red rounded-full hover:bg-dark-bg transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step Progress line */}
            {step < 4 && (
              <div className="flex bg-dark-bg h-[2px] relative">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-accent-red transition-all duration-300"
                  style={{ width: `${(step - 1) * 33.3}%` }}
                />
              </div>
            )}

            {/* Content Body */}
            <div className="p-6 md:p-8">
              
              {validationError && (
                <div className="mb-5 p-3.5 bg-accent-red/10 border border-accent-red/20 rounded flex items-start gap-3 text-[11px] text-white">
                  <ShieldAlert className="w-4 h-4 text-accent-red flex-shrink-0 mt-0.5" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* STEP 1: Specialty Selection */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-white uppercase">
                      Select Clinical Focus
                    </h3>
                    <p className="text-[11px] text-dark-text-secondary font-light">
                      Specify the primary reason for scheduling this cardiovascular consultation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {[
                      "Clinical Cardiology Consultation (Initial / Ref)",
                      "Interventional Evaluation (Angioplasty / Stents)",
                      "Arrhythmia & Pacemaker Profiling",
                      "Preventive Lipid & Plaque Assessment",
                    ].map((spec) => (
                      <button
                        key={spec}
                        onClick={() => {
                          setSelectedSpecialty(spec);
                          setValidationError("");
                        }}
                        className={`w-full text-left px-5 py-4 border rounded-lg transition-all text-[11px] font-mono tracking-wider font-bold uppercase cursor-pointer flex items-center justify-between ${
                          selectedSpecialty === spec
                            ? "bg-accent-red/5 border-accent-red text-white"
                            : "bg-dark-bg border-dark-border hover:border-dark-text-secondary/35 text-dark-text-secondary hover:text-white"
                        }`}
                      >
                        <span>{spec}</span>
                        <ArrowRight className={`w-3.5 h-3.5 ${selectedSpecialty === spec ? "text-accent-red" : "text-transparent"}`} />
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      className="px-6 py-3 font-mono text-[9px] font-bold tracking-widest bg-accent-red text-white hover:bg-accent-red-hover rounded-full flex items-center gap-1.5 transition-all"
                    >
                      CHOOSE TIME SLOT <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Slot Selection */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-white uppercase flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent-red" />
                      Select Date & Time Slot
                    </h3>
                    <p className="text-[11px] text-dark-text-secondary font-light">
                      All slot hours are configured in clinic local time: <span className="font-mono font-bold text-accent-red">ASIA/KOLKATA (IST)</span>.
                    </p>
                  </div>

                  {/* Date Grid */}
                  <div className="space-y-2">
                    <label className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                      AVAILABLE DAYS (MON - SAT)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {availableDates.map((item) => (
                        <button
                          key={item.dateStr}
                          onClick={() => {
                            setSelectedDate(item.dateStr);
                            setValidationError("");
                          }}
                          className={`px-3 py-3 border rounded-lg text-center transition-all text-[11px] font-mono tracking-wider font-bold cursor-pointer ${
                            selectedDate === item.dateStr
                              ? "bg-accent-red/5 border-accent-red text-white"
                              : "bg-dark-bg border-dark-border hover:border-dark-text-secondary/20 text-dark-text-secondary hover:text-white"
                          }`}
                        >
                          {item.display.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slot Grid */}
                  {selectedDate && (
                    <div className="space-y-2 pt-2 animate-in fade-in duration-300">
                      <label className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider flex items-center justify-between">
                        <span>AVAILABLE SLOTS</span>
                        <span className="flex items-center gap-1.5 text-[8px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-dark-border" /> Booked
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-red" /> Available
                        </span>
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {timeSlots.map((slot) => {
                          const isBooked = !slot.available;
                          const isLocked = lockedSlots.includes(`${selectedDate}_${slot.time}`);
                          const isDisabled = isBooked || isLocked;

                          return (
                            <button
                              key={slot.time}
                              disabled={isDisabled}
                              onClick={() => {
                                setSelectedTime(slot.time);
                                setSelectedUtcTime(slot.utcOffset);
                                setValidationError("");
                              }}
                              className={`py-2.5 px-1 border rounded-lg text-center text-[10px] font-mono font-bold transition-all ${
                                isDisabled
                                  ? "bg-dark-bg/30 border-dark-border/20 text-dark-text-secondary/20 cursor-not-allowed line-through"
                                  : selectedTime === slot.time
                                  ? "bg-accent-red/5 border-accent-red text-white"
                                  : "bg-dark-bg border-dark-border hover:border-dark-text-secondary/30 text-dark-text-secondary hover:text-white cursor-pointer"
                              }`}
                            >
                              {slot.time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-full border border-dark-border text-dark-text-secondary hover:text-white font-mono text-[9px] font-bold"
                    >
                      BACK
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="px-6 py-3 font-mono text-[9px] font-bold tracking-widest bg-accent-red text-white hover:bg-accent-red-hover rounded-full flex items-center gap-1.5 transition-all"
                    >
                      PATIENT DETAILS <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Patient Details Form */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-white uppercase flex items-center gap-2">
                      <User className="w-4 h-4 text-accent-red" />
                      Patient Information
                    </h3>
                    <p className="text-[11px] text-dark-text-secondary font-light">
                      Please enter demographic and contact details. Slot will be locked for checkout.
                    </p>
                  </div>

                  {/* Summary bar */}
                  <div className="p-3 bg-dark-bg border border-dark-border rounded-lg space-y-1 text-dark-text-secondary font-mono text-[10px]">
                    <p><span className="font-bold text-white">SPECIALTY:</span> {selectedSpecialty.toUpperCase()}</p>
                    <p>
                      <span className="font-bold text-white">APPOINTMENT:</span> {selectedDate} @ {selectedTime} (IST)
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="name" className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                          FULL NAME <span className="text-accent-red">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={patientDetails.name}
                          onChange={(e) => setPatientDetails(p => ({ ...p, name: e.target.value }))}
                          placeholder="Full Name"
                          className="w-full bg-dark-bg border border-dark-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-accent-red text-xs text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="status" className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                          PATIENT STATUS
                        </label>
                        <select
                          id="status"
                          value={patientDetails.status}
                          onChange={(e) => setPatientDetails(p => ({ ...p, status: e.target.value as 'new' | 'existing' }))}
                          className="w-full bg-dark-bg border border-dark-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-accent-red text-xs text-dark-text-secondary"
                        >
                          <option value="new">New Patient</option>
                          <option value="existing">Existing Patient</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="phone" className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                          PHONE NUMBER <span className="text-accent-red">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={patientDetails.phone}
                          onChange={(e) => setPatientDetails(p => ({ ...p, phone: e.target.value }))}
                          placeholder="+91 98300 12345"
                          className="w-full bg-dark-bg border border-dark-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-accent-red text-xs text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="email" className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                          EMAIL ADDRESS <span className="text-accent-red">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={patientDetails.email}
                          onChange={(e) => setPatientDetails(p => ({ ...p, email: e.target.value }))}
                          placeholder="email@example.com"
                          className="w-full bg-dark-bg border border-dark-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-accent-red text-xs text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="notes" className="block text-[9px] font-mono font-bold text-dark-text-secondary uppercase tracking-wider">
                        SYMPTOMS / CLINICAL NOTES
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={patientDetails.notes}
                        onChange={(e) => setPatientDetails(p => ({ ...p, notes: e.target.value }))}
                        placeholder="Briefly describe your cardiac symptoms or history..."
                        className="w-full bg-dark-bg border border-dark-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-accent-red text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-full border border-dark-border text-dark-text-secondary hover:text-white font-mono text-[9px] font-bold"
                    >
                      BACK
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 font-mono text-[9px] font-bold tracking-widest bg-accent-red text-white hover:bg-accent-red-hover rounded-full flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {isSubmitting ? "REGISTERING..." : "CONFIRM APPOINTMENT"}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: Success confirmation screen */}
              {step === 4 && (
                <div className="flex flex-col items-center text-center py-6 space-y-6 animate-in scale-in duration-300">
                  <div className="w-14 h-14 rounded-full bg-accent-red/10 flex items-center justify-center text-accent-red">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-extrabold text-white uppercase tracking-wider">
                      APPOINTMENT CONFIRMED
                    </h3>
                    <p className="text-xs text-dark-text-secondary leading-relaxed font-light max-w-sm">
                      Thank you, <strong>{patientDetails.name}</strong>. Your slot on <strong>{selectedDate} @ {selectedTime}</strong> has been locked successfully.
                    </p>
                    <div className="pt-3 p-3 bg-dark-bg border border-dark-border rounded-lg text-left text-[10px] font-mono text-dark-text-secondary max-w-sm mx-auto space-y-1.5">
                      <p><span className="font-bold text-white">STATUS:</span> CONFIRMED & LOCKED</p>
                      <p><span className="font-bold text-white">COMMUNICATION:</span> <span className="text-accent-red">[SIMULATED]</span> SMS/WHATSAPP DISPATCHED</p>
                      <p><span className="font-bold text-white">TIMEZONE:</span> Asia/Kolkata (IST)</p>
                      <p className="text-[8px] text-dark-text-secondary/40 italic pt-1">* Notification delivery is simulated until real backend integration.</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-dark-border w-full flex justify-center">
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-full border border-dark-border text-dark-text-secondary hover:text-white font-mono text-[9px] font-bold"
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
