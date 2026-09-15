'use client';

import React, { useEffect, useMemo, useState } from 'react';

const MONTH_NAMES = [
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
const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function toDateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

const inputStyle = {
  backgroundColor: 'rgba(0,0,0,0.2)',
  border: '1px solid rgba(255,255,255,0.06)',
};

export function AdminAvailabilityClient() {
  const [offDays, setOffDays] = useState<string[]>([]);
  const [schedule, setSchedule] = useState({
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
  });
  const [cursorMonth, setCursorMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/availability', { cache: 'no-store' });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to load');
      setOffDays((json.data.offDays as string[]) || []);
      if (json.data.schedule) setSchedule(json.data.schedule);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const offSet = useMemo(() => new Set(offDays), [offDays]);

  const dayCells = useMemo(() => {
    const year = cursorMonth.getFullYear();
    const month = cursorMonth.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(toDateStr(new Date(year, month, d)));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [cursorMonth]);

  const todayStr = toDateStr(new Date());

  const toggleOff = (dateStr: string) => {
    setError('');
    setSuccess('');
    setOffDays((prev) =>
      prev.includes(dateStr) ? prev.filter((d) => d !== dateStr) : [...prev, dateStr]
    );
  };

  const save = async () => {
    if (schedule.start_time >= schedule.end_time) {
      setError('End time must be after start time.');
      return;
    }
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ offDays, schedule }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to save');
      setSuccess('Schedule saved. You work every day except the marked OFF days.');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const monthLabel = `${MONTH_NAMES[cursorMonth.getMonth()]} ${cursorMonth.getFullYear()}`;
  const prevMonth = () => setCursorMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const nextMonth = () => setCursorMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));

  if (loading) {
    return (
      <div className="animate-pulse">
        <div
          className="rounded-8 mb-5 h-6 w-40"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
        />
        <div className="rounded-12 h-96" style={{ backgroundColor: '#161714' }} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-white/85">Working Schedule</h2>
        <p className="mt-1 text-sm text-white/60">
          You work every day by default. Mark the <span className="text-white/70">OFF</span> dates
          below when you&apos;re not available, then set your daily hours.
        </p>
      </div>

      {error && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.2)',
            color: '#EF4444',
          }}
        >
          {error}
        </div>
      )}
      {success && (
        <div
          className="rounded-8 border p-3 text-sm"
          style={{
            backgroundColor: 'rgba(34,197,94,0.08)',
            borderColor: 'rgba(34,197,94,0.2)',
            color: '#22C55E',
          }}
        >
          {success}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Calendar */}
        <div
          className="rounded-12 p-6"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-white/85">
              <span style={{ color: 'var(--accent)' }}>📅</span> Mark Non-Working (OFF) Dates
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="cursor-pointer rounded-md px-2 py-1 text-sm text-white/50 hover:text-white"
              >
                ‹
              </button>
              <span className="min-w-24 text-center text-sm font-semibold text-white/80">
                {monthLabel}
              </span>
              <button
                onClick={nextMonth}
                className="cursor-pointer rounded-md px-2 py-1 text-sm text-white/50 hover:text-white"
              >
                ›
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center">
            {WEEKDAY_LABELS.map((w, i) => (
              <div key={i} className="py-1 text-[10px] font-semibold text-white/55 uppercase">
                {w}
              </div>
            ))}
            {dayCells.map((dateStr, i) => {
              if (!dateStr) return <div key={i} />;
              const isOff = offSet.has(dateStr);
              const isPast = dateStr < todayStr;
              return (
                <button
                  key={dateStr}
                  disabled={isPast}
                  onClick={() => toggleOff(dateStr)}
                  className={`relative m-0.5 flex h-9 cursor-pointer items-center justify-center rounded-md text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-25 ${
                    isOff ? 'text-white' : 'text-white/70'
                  }`}
                  style={{
                    backgroundColor: isOff ? '#EF4444' : 'rgba(0,0,0,0.2)',
                    border: isOff
                      ? '1px solid rgba(239,68,68,0.6)'
                      : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {parseInt(dateStr.slice(8), 10)}
                  {isOff && (
                    <span className="absolute top-1 right-1 text-[7px] font-bold text-white">
                      OFF
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-white/65">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#EF4444]" />
              OFF (non-working)
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-sm border"
                style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              />
              Working (default)
            </span>
          </div>

          <p className="mt-3 text-xs text-white/65">
            {offDays.length} OFF date{offDays.length === 1 ? '' : 's'} marked. Everything else is a
            working day.
          </p>
        </div>

        {/* Schedule */}
        <div
          className="rounded-12 p-6"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white/85">
            <span style={{ color: 'var(--accent)' }}>⏰</span> Daily Working Hours
          </h3>
          <p className="mt-1 text-xs text-white/55">
            These hours apply to every working day you haven&apos;t marked OFF above.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-[10px] font-semibold tracking-wider text-white/65 uppercase">
                Start time
              </label>
              <input
                type="time"
                value={schedule.start_time}
                onChange={(e) => setSchedule((s) => ({ ...s, start_time: e.target.value }))}
                className="rounded-8 w-full border px-3 py-2 text-sm text-white/70 outline-none"
                style={inputStyle}
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-[10px] font-semibold tracking-wider text-white/65 uppercase">
                End time
              </label>
              <input
                type="time"
                value={schedule.end_time}
                onChange={(e) => setSchedule((s) => ({ ...s, end_time: e.target.value }))}
                className="rounded-8 w-full border px-3 py-2 text-sm text-white/70 outline-none"
                style={inputStyle}
              />
            </div>
            <div className="col-span-2">
              <label className="mb-1 block text-[10px] font-semibold tracking-wider text-white/65 uppercase">
                Appointment duration
              </label>
              <select
                value={schedule.slot_duration}
                onChange={(e) =>
                  setSchedule((s) => ({ ...s, slot_duration: parseInt(e.target.value, 10) }))
                }
                className="rounded-8 w-full border px-3 py-2 text-sm text-white/70 outline-none"
                style={inputStyle}
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              onClick={save}
              disabled={saving}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white transition-all disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {saving ? 'Saving...' : 'Save Schedule'}
            </button>
          </div>
        </div>
      </div>

      {/* Marked off dates */}
      <div
        className="rounded-12 p-6"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <h3 className="text-sm font-semibold text-white/85">
          <span style={{ color: 'var(--accent)' }}>🔴</span> OFF Dates (Not Working)
        </h3>
        {offDays.length === 0 ? (
          <p className="mt-3 text-xs text-white/55">No OFF dates marked — you work every day.</p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {[...offDays].sort().map((date) => (
              <span
                key={date}
                className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 px-3 py-1.5 text-xs text-white/80"
                style={{ backgroundColor: 'rgba(239,68,68,0.1)' }}
              >
                {new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
                <button
                  onClick={() => toggleOff(date)}
                  className="cursor-pointer text-white/65 transition-colors hover:text-white"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
