'use client';

import React, { useEffect, useState } from 'react';

type Status = 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled' | 'rejected';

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

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'rescheduled', label: 'Rescheduled' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
] as const;

const STATUS_STYLES: Record<
  string,
  { backgroundColor: string; borderColor: string; color: string }
> = {
  pending: {
    backgroundColor: 'rgba(245,158,11,0.14)',
    borderColor: 'rgba(245,158,11,0.4)',
    color: '#FBBF24',
  },
  confirmed: {
    backgroundColor: 'rgba(34,197,94,0.14)',
    borderColor: 'rgba(34,197,94,0.4)',
    color: '#4ADE80',
  },
  completed: {
    backgroundColor: 'rgba(148,163,184,0.16)',
    borderColor: 'rgba(148,163,184,0.4)',
    color: '#CBD5E1',
  },
  cancelled: {
    backgroundColor: 'rgba(239,68,68,0.14)',
    borderColor: 'rgba(239,68,68,0.4)',
    color: '#F87171',
  },
  rejected: {
    backgroundColor: 'rgba(239,68,68,0.08)',
    borderColor: 'rgba(239,68,68,0.2)',
    color: '#EF4444',
  },
  rescheduled: {
    backgroundColor: 'rgba(96,165,250,0.14)',
    borderColor: 'rgba(96,165,250,0.4)',
    color: '#93C5FD',
  },
};

const STATUS_LABEL: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  rescheduled: 'Rescheduled',
  completed: 'Completed',
  cancelled: 'Cancelled',
  rejected: 'Rejected',
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatTime(t: string) {
  const [h, m] = t.split(':');
  const hour = parseInt(h || '0', 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${m} ${ampm}`;
}

export function AdminAppointmentsClient() {
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [resendingId, setResendingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    const params = new URLSearchParams({ pageSize: '100' });
    if (activeTab !== 'all') params.set('status', activeTab);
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
  }, [activeTab]);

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
    if (!json.success) setError(json.error || 'Failed to update');
    else load();
  };

  const resendNotification = async (apt: AppointmentRow) => {
    setResendingId(apt.id);
    setError('');
    try {
      const res = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointmentId: apt.id, type: 'resend' }),
      });
      const json = await res.json();
      if (!json.success) setError(json.error || 'Failed to resend');
    } catch {
      setError('Failed to resend');
    } finally {
      setResendingId(null);
    }
  };

  const counts = Object.fromEntries(
    TABS.map((t) => [
      t.key,
      t.key === 'all' ? appointments.length : appointments.filter((a) => a.status === t.key).length,
    ])
  );

  if (loading) {
    return (
      <div className="animate-pulse">
        <div
          className="rounded-8 mb-5 h-6 w-32"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
        />
        <div className="mb-6 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-8 w-20 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
        <div className="grid gap-3.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="rounded-12 flex items-center gap-5 p-5 max-md:flex-col max-md:items-start"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div
                className="h-10 w-10 shrink-0 rounded-full"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              />
              <div className="flex-1 space-y-2">
                <div
                  className="rounded-8 h-4 w-32"
                  style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                />
                <div
                  className="rounded-8 h-3 w-24"
                  style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                />
              </div>
              <div
                className="h-6 w-20 rounded-full"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-5 text-lg font-semibold text-white/85">Appointments</h2>

      {error && (
        <div
          className="rounded-8 mb-4 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all ${
              activeTab === tab.key ? 'text-white' : 'text-white/65 hover:text-white/70'
            }`}
            style={
              activeTab === tab.key
                ? { backgroundColor: 'var(--accent)' }
                : {
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }
            }
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            <span
              className={`ml-1.5 text-[10px] ${
                activeTab === tab.key ? 'text-white/60' : 'text-white/45'
              }`}
            >
              ({counts[tab.key] || 0})
            </span>
          </button>
        ))}
      </div>

      {appointments.length === 0 ? (
        <div className="py-16 text-center text-sm text-white/45">No appointments found.</div>
      ) : (
        <div className="grid gap-3.5">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="rounded-12 flex items-center gap-5 p-5 transition-colors max-md:flex-col max-md:items-start"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                }}
              >
                {getInitials(apt.patient_name)}
              </div>

              <div className="grid min-w-0 flex-1 grid-cols-[1fr_auto_auto] items-center gap-x-6 gap-y-1 max-md:w-full max-md:grid-cols-2">
                <div className="min-w-0">
                  <div className="truncate text-sm text-white/75">{apt.patient_name}</div>
                  <a
                    href={`tel:${apt.patient_phone}`}
                    className="truncate text-[11px] text-white/55 transition-colors hover:text-white/60"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {apt.patient_phone}
                  </a>
                </div>
                <span className="font-mono text-[11px] whitespace-nowrap text-white/65">
                  {formatDate(apt.appointment_date)}
                </span>
                <span className="font-mono text-[11px] whitespace-nowrap text-white/65">
                  {formatTime(apt.appointment_time)}
                </span>
                {apt.reason && (
                  <span className="col-span-full truncate text-[10px] text-white/50">
                    {apt.reason}
                  </span>
                )}
              </div>

              <span
                className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                style={STATUS_STYLES[apt.status]}
              >
                {STATUS_LABEL[apt.status] || apt.status}
              </span>

              <div className="flex shrink-0 flex-wrap gap-1.5">
                <button
                  onClick={() => resendNotification(apt)}
                  disabled={resendingId === apt.id || busyId === apt.id}
                  className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                  style={{
                    backgroundColor: 'rgba(46,111,158,0.1)',
                    border: '1px solid rgba(46,111,158,0.2)',
                    color: '#4da6e8',
                  }}
                >
                  {resendingId === apt.id ? '...' : 'Notify'}
                </button>
                {apt.status === 'pending' && (
                  <>
                    <button
                      onClick={() => setStatus(apt.id, 'confirmed')}
                      disabled={busyId === apt.id}
                      className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                      style={{
                        backgroundColor: 'rgba(34,197,94,0.1)',
                        border: '1px solid rgba(34,197,94,0.2)',
                        color: '#22C55E',
                      }}
                    >
                      {busyId === apt.id ? '...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => setStatus(apt.id, 'rejected')}
                      disabled={busyId === apt.id}
                      className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                      style={{
                        backgroundColor: 'rgba(239,68,68,0.08)',
                        border: '1px solid rgba(239,68,68,0.2)',
                        color: '#EF4444',
                      }}
                    >
                      {busyId === apt.id ? '...' : 'Reject'}
                    </button>
                  </>
                )}
                {(apt.status === 'confirmed' || apt.status === 'rescheduled') && (
                  <button
                    onClick={() => setStatus(apt.id, 'completed')}
                    disabled={busyId === apt.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                    style={{
                      backgroundColor: 'rgba(34,197,94,0.1)',
                      border: '1px solid rgba(34,197,94,0.2)',
                      color: '#22C55E',
                    }}
                  >
                    {busyId === apt.id ? '...' : 'Complete'}
                  </button>
                )}
                {(apt.status === 'cancelled' || apt.status === 'rejected') && (
                  <button
                    onClick={() => setStatus(apt.id, 'pending')}
                    disabled={busyId === apt.id}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all disabled:opacity-50"
                    style={{
                      backgroundColor: 'rgba(245,158,11,0.1)',
                      border: '1px solid rgba(245,158,11,0.2)',
                      color: '#F59E0B',
                    }}
                  >
                    {busyId === apt.id ? '...' : 'Restore'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
