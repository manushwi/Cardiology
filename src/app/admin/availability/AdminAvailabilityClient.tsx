'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, Plus, Trash2, Save, ShieldAlert, Clock } from 'lucide-react';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface AvailabilityRow {
  day_of_week: number;
  start_time: string;
  end_time: string;
  slot_duration: number;
  is_active: boolean;
}

interface BlockedDateRow {
  id: string;
  date: string;
  reason: string | null;
}

const EMPTY_ROW: AvailabilityRow = {
  day_of_week: 1,
  start_time: '09:00',
  end_time: '17:00',
  slot_duration: 30,
  is_active: true,
};

function buildInitialRows(rows: AvailabilityRow[]): AvailabilityRow[] {
  const map = new Map<number, AvailabilityRow>();
  rows.forEach((r) => map.set(r.day_of_week, r));
  return DAY_NAMES.map(
    (_, i) => map.get(i) || { ...EMPTY_ROW, day_of_week: i, is_active: map.has(i) }
  );
}

export function AdminAvailabilityClient() {
  const [rows, setRows] = useState<AvailabilityRow[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newBlockedDate, setNewBlockedDate] = useState('');
  const [newBlockedReason, setNewBlockedReason] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/availability', { cache: 'no-store' });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to load availability');
      setRows(buildInitialRows(json.data.availability));
      setBlockedDates(json.data.blockedDates);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load availability');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const updateRow = (idx: number, patch: Partial<AvailabilityRow>) => {
    setRows((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
    setSuccess('');
  };

  const toggleDay = (idx: number) => {
    setRows((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, is_active: !row.is_active } : row))
    );
    setSuccess('');
  };

  const saveAvailability = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    const activeRows = rows.filter((r) => r.is_active);
    try {
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ availability: activeRows }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save availability');
      setSuccess('Working hours saved');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save availability');
    } finally {
      setSaving(false);
    }
  };

  const addBlockedDate = async () => {
    if (!newBlockedDate) return;
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/blocked-dates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: newBlockedDate, reason: newBlockedReason || undefined }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to add blocked date');
      setNewBlockedDate('');
      setNewBlockedReason('');
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add blocked date');
    }
  };

  const removeBlockedDate = async (id: string) => {
    setError('');
    try {
      const res = await fetch(`/api/blocked-dates?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to remove blocked date');
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to remove blocked date');
    }
  };

  if (loading) {
    return (
      <div className="text-nanobot-text-muted flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">Availability</h1>
        <p className="text-body text-nanobot-text-secondary mt-1">
          Set recurring working hours. Patients only see open slots on active days (IST).
        </p>
      </div>

      {error && (
        <div className="bg-nanobot-error/10 border-nanobot-error/30 text-nanobot-error flex items-start gap-3 rounded-lg border p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-body-sm">{error}</p>
        </div>
      )}
      {success && (
        <div className="bg-nanobot-success/10 border-nanobot-success/30 text-nanobot-success text-body-sm rounded-lg border p-4">
          {success}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly schedule editor */}
        <div className="card space-y-4 p-6">
          <h2 className="text-h3 font-display text-nanobot-text-primary flex items-center gap-2 font-semibold">
            <Clock className="text-nanobot-electric-blue h-5 w-5" /> Weekly Working Hours
          </h2>
          <div className="divide-nanobot-border divide-y">
            {rows.map((row, idx) => (
              <div key={row.day_of_week} className="flex items-center gap-3 py-3">
                <label className="flex w-28 cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={row.is_active}
                    onChange={() => toggleDay(idx)}
                    className="border-nanobot-border bg-nanobot-surface text-nanobot-electric-blue focus:ring-nanobot-electric-blue h-4 w-4 rounded"
                  />
                  <span className="text-body-sm text-nanobot-text-primary font-medium">
                    {DAY_NAMES[row.day_of_week]}
                  </span>
                </label>
                <input
                  type="time"
                  value={row.start_time}
                  disabled={!row.is_active}
                  onChange={(e) => updateRow(idx, { start_time: e.target.value })}
                  className="input flex-1 disabled:opacity-40"
                />
                <span className="text-nanobot-text-muted">–</span>
                <input
                  type="time"
                  value={row.end_time}
                  disabled={!row.is_active}
                  onChange={(e) => updateRow(idx, { end_time: e.target.value })}
                  className="input flex-1 disabled:opacity-40"
                />
                <select
                  value={row.slot_duration}
                  disabled={!row.is_active}
                  onChange={(e) => updateRow(idx, { slot_duration: parseInt(e.target.value, 10) })}
                  className="input w-24 disabled:opacity-40"
                >
                  <option value={15}>15m</option>
                  <option value={30}>30m</option>
                  <option value={45}>45m</option>
                  <option value={60}>60m</option>
                </select>
              </div>
            ))}
          </div>
          <button
            onClick={saveAvailability}
            disabled={saving}
            className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-colors disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Working Hours
          </button>
        </div>

        {/* Blocked dates */}
        <div className="card space-y-4 p-6">
          <h2 className="text-h3 font-display text-nanobot-text-primary flex items-center gap-2 font-semibold">
            <Plus className="text-nanobot-electric-blue h-5 w-5" /> Blocked Dates
          </h2>
          <p className="text-body-sm text-nanobot-text-muted">
            Holidays or leave days when no appointments can be booked.
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="date"
              value={newBlockedDate}
              onChange={(e) => setNewBlockedDate(e.target.value)}
              className="input flex-1"
              aria-label="Blocked date"
            />
            <input
              type="text"
              value={newBlockedReason}
              onChange={(e) => setNewBlockedReason(e.target.value)}
              placeholder="Reason (optional)"
              className="input flex-1"
              aria-label="Reason"
            />
            <button
              onClick={addBlockedDate}
              className="bg-nanobot-electric-blue/10 text-nanobot-electric-blue hover:bg-nanobot-electric-blue/20 text-body-sm inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-medium transition-colors"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>

          <div className="mt-2 space-y-2">
            {blockedDates.length === 0 ? (
              <p className="text-body-sm text-nanobot-text-muted">No blocked dates.</p>
            ) : (
              blockedDates.map((bd) => (
                <div
                  key={bd.id}
                  className="bg-nanobot-surface border-nanobot-border flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-body-sm text-nanobot-text-primary font-medium">
                      {new Date(`${bd.date}T00:00:00`).toLocaleDateString()}
                    </p>
                    {bd.reason && (
                      <p className="text-body-sm text-nanobot-text-muted">{bd.reason}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeBlockedDate(bd.id)}
                    className="text-nanobot-text-muted hover:text-nanobot-error hover:bg-nanobot-error/10 cursor-pointer rounded-lg p-2 transition-colors"
                    aria-label="Remove blocked date"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
