'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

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
  });
}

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

interface AppointmentRow {
  id: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  booking_reference: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [galleryCount, setGalleryCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [featuredCount, setFeaturedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [aptRes, galRes, revRes] = await Promise.all([
          fetch('/api/appointments?pageSize=100', { cache: 'no-store' }).then((r) => r.json()),
          fetch('/api/gallery?all=1', { cache: 'no-store' }).then((r) => r.json()),
          fetch('/api/reviews', { cache: 'no-store' }).then((r) => r.json()),
        ]);
        if (cancelled) return;
        setAppointments(aptRes.data || []);
        setGalleryCount(galRes.data?.length || 0);
        const reviews = revRes.data || [];
        setReviewCount(reviews.length);
        setFeaturedCount(reviews.filter((r: { featured?: boolean }) => r.featured).length);
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    const interval = setInterval(load, 15000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const total = appointments.length;
  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const recent = appointments.slice(0, 5);

  const stats = [
    {
      val: String(total),
      label: 'Total Bookings',
      chg: `${completedCount} completed`,
      color: completedCount > 0 ? '#22C55E' : 'var(--accent)',
    },
    {
      val: String(pendingCount),
      label: 'Pending Review',
      chg: pendingCount > 0 ? `⚠ ${pendingCount} urgent` : 'None pending',
      color: pendingCount > 0 ? '#F59E0B' : '#22C55E',
    },
    {
      val: String(reviewCount),
      label: 'Reviews',
      chg: `${featuredCount} featured`,
      color: featuredCount > 0 ? '#A78BFA' : 'var(--accent)',
    },
    {
      val: String(galleryCount),
      label: 'Gallery Images',
      chg: 'Manage images',
      color: 'var(--accent)',
    },
  ];

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="mb-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-12 h-[120px] p-[22px]"
              style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
            />
          ))}
        </div>
        <div
          className="rounded-12 h-64 p-5"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        />
      </div>
    );
  }

  return (
    <>
      <div className="mb-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-12 relative p-[22px]"
            style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="mb-1 truncate font-mono text-[32px] leading-none font-medium text-white max-md:text-xl">
              {stat.val}
            </div>
            <div className="mb-2 text-xs tracking-wide text-white/60 uppercase">{stat.label}</div>
            <div className="flex items-center gap-1 text-[11px]" style={{ color: stat.color }}>
              {stat.chg}
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-12 mb-3.5 overflow-hidden"
        style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'rgba(255,255,255,0.04)' }}
        >
          <span className="text-sm font-semibold text-white/85">Recent Bookings</span>
          <Link
            href="/admin/appointments"
            className="cursor-pointer text-xs"
            style={{ color: 'var(--accent)' }}
          >
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          {recent.length === 0 ? (
            <div className="py-12 text-center text-sm text-white/45">No bookings yet.</div>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.2)',
                    borderColor: 'rgba(255,255,255,0.04)',
                  }}
                >
                  {['Customer', 'Date', 'Status'].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-2.5 text-left text-[10px] tracking-widest whitespace-nowrap text-white/50 uppercase"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((row) => (
                  <tr
                    key={row.id}
                    className="cursor-pointer border-b transition-colors hover:bg-white/[0.04]"
                    style={{ borderColor: 'rgba(255,255,255,0.03)' }}
                    onClick={() => router.push('/admin/appointments')}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                          style={{
                            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                          }}
                        >
                          {getInitials(row.patient_name)}
                        </div>
                        <div className="min-w-0">
                          <span className="block max-w-[160px] truncate text-sm text-white/75">
                            {row.patient_name}
                          </span>
                          <span className="block max-w-[160px] truncate text-[11px] text-white/55">
                            {row.patient_email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="font-mono text-[11px] whitespace-nowrap text-white/65">
                      {formatDate(row.appointment_date)} · {row.appointment_time}
                    </td>
                    <td className="px-5">
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px]"
                        style={STATUS_STYLES[row.status]}
                      >
                        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
