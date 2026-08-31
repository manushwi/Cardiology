'use client';

import React, { useEffect, useState } from 'react';
import { Check, X, CalendarCheck, Loader2, Stethoscope, ShieldAlert } from 'lucide-react';

type Status = 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';

interface AppointmentRow {
  id: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  appointment_type: string;
  appointment_date: string;
  appointment_time: string;
  status: Status;
  reason: string;
  notes: string | null;
  booking_reference: string;
  created_at: string;
}

const FILTERS: Array<{ value: Status | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'rescheduled', label: 'Rescheduled' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const statusColor: Record<Status, string> = {
  pending: 'bg-nanobot-warning/10 text-nanobot-warning',
  confirmed: 'bg-nanobot-success/10 text-nanobot-success',
  rescheduled: 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue',
  completed: 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue',
  cancelled: 'bg-nanobot-error/10 text-nanobot-error',
};

export function AdminAppointmentsClient() {
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    const params = new URLSearchParams({ pageSize: '100' });
    if (filter !== 'all') params.set('status', filter);
    try {
      const res = await fetch(`/api/appointments?${params.toString()}`, { cache: 'no-store' });
      const json = await res.json();
      if (json.success) setAppointments(json.data);
      else setError(json.error || 'Failed to load appointments');
    } catch {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const setStatus = async (id: string, status: Status) => {
    setBusyId(id);
    setError('');
    const res = await fetch('/api/appointments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    setBusyId(null);
    const json = await res.json();
    if (!json.success) setError(json.error || 'Failed to update appointment');
    else load();
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(':');
    const hour = parseInt(h || '0', 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">Appointments</h1>
        <p className="text-body text-nanobot-text-secondary mt-1">
          Bookings submitted by patients through the website, updates sync to Supabase.
        </p>
      </div>

      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-3 rounded-lg border p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-body-sm cursor-pointer rounded-full px-4 py-1.5 font-medium transition-colors ${
              filter === f.value
                ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue border-nanobot-electric-blue/40 border'
                : 'bg-nanobot-surface text-nanobot-text-secondary border-nanobot-border hover:text-nanobot-text-primary border'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-nanobot-text-muted flex items-center justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-nanobot-text-muted py-16 text-center">
          <Stethoscope className="text-nanobot-border mx-auto mb-4 h-12 w-12" />
          <p className="text-body">
            No appointments{filter !== 'all' ? ` with status "${filter}"` : ''} found.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((apt) => (
            <div key={apt.id} className="card p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-nanobot-text-primary font-semibold">
                      {apt.patient_name}
                    </h3>
                    <span
                      className={`text-body-sm inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${statusColor[apt.status]}`}
                    >
                      {apt.status}
                    </span>
                    <span className="text-body-sm text-nanobot-text-muted font-mono">
                      {apt.booking_reference}
                    </span>
                  </div>
                  <p className="text-body-sm text-nanobot-text-secondary">
                    {new Date(`${apt.appointment_date}T00:00:00`).toLocaleDateString()} at{' '}
                    {formatTime(apt.appointment_time)} ·{' '}
                    <span className="capitalize">{apt.appointment_type.replace('-', ' ')}</span>
                  </p>
                  <div className="text-body-sm text-nanobot-text-muted space-y-0.5">
                    <p>{apt.patient_email}</p>
                    <p>{apt.patient_phone}</p>
                    {apt.reason && (
                      <p className="text-nanobot-text-secondary">Reason: {apt.reason}</p>
                    )}
                    {apt.notes && <p>Notes: {apt.notes}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2 lg:flex-col lg:items-end">
                  {apt.status === 'pending' && (
                    <>
                      <button
                        onClick={() => setStatus(apt.id, 'confirmed')}
                        disabled={busyId === apt.id}
                        className="text-body-sm bg-nanobot-success/10 text-nanobot-success hover:bg-nanobot-success/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                      >
                        {busyId === apt.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                        Confirm
                      </button>
                      <button
                        onClick={() => setStatus(apt.id, 'cancelled')}
                        disabled={busyId === apt.id}
                        className="text-body-sm bg-nanobot-error/10 text-nanobot-error hover:bg-nanobot-error/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                      >
                        {busyId === apt.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                        Cancel
                      </button>
                    </>
                  )}
                  {(apt.status === 'confirmed' || apt.status === 'rescheduled') && (
                    <button
                      onClick={() => setStatus(apt.id, 'completed')}
                      disabled={busyId === apt.id}
                      className="text-body-sm bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                    >
                      {busyId === apt.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CalendarCheck className="h-4 w-4" />
                      )}
                      Mark Completed
                    </button>
                  )}
                  {apt.status === 'cancelled' && (
                    <button
                      onClick={() => setStatus(apt.id, 'pending')}
                      disabled={busyId === apt.id}
                      className="text-body-sm bg-nanobot-warning/10 text-nanobot-warning hover:bg-nanobot-warning/20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors disabled:opacity-50"
                    >
                      {busyId === apt.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                      Restore
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
