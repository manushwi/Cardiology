import { Metadata } from 'next';
import { getDashboardStats } from '@/lib/supabase/queries';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Counter } from '@/components/animation/ScrollAnimated';
import { cn } from '@/lib/utils';
import {
  Stethoscope,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  FileText,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard | Nanobot Medical Admin',
  robots: 'noindex',
};

async function getStats() {
  return getDashboardStats();
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const statCards = [
    {
      title: "Today's Appointments",
      value: stats.today,
      icon: Calendar,
      color: 'text-nanobot-electric-blue',
      bg: 'bg-nanobot-electric-blue/10',
    },
    {
      title: 'Upcoming',
      value: stats.upcoming,
      icon: Clock,
      color: 'text-nanobot-success',
      bg: 'bg-nanobot-success/10',
    },
    {
      title: 'Total Appointments',
      value: stats.total,
      icon: Stethoscope,
      color: 'text-nanobot-text-primary',
      bg: 'bg-nanobot-surface-elevated/50',
    },
    {
      title: 'Pending Confirmation',
      value: stats.pending,
      icon: AlertTriangle,
      color: 'text-nanobot-warning',
      bg: 'bg-nanobot-warning/10',
    },
  ];

  const recentAppointments = stats.recentPatients.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-h1 font-display text-nanobot-text-primary font-bold">Dashboard</h1>
          <p className="text-body text-nanobot-text-secondary mt-1">
            Welcome back. Here&apos;s an overview of your practice.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <div
              className="to-nanobot-electric-blue/5 absolute top-0 right-0 h-24 w-24 -translate-x-1/2 translate-y-1/2 rounded-full bg-gradient-to-bl from-transparent"
              aria-hidden="true"
            />
            <CardContent className="relative">
              <div className="mb-4 flex items-start justify-between">
                <div
                  className={cn('flex h-12 w-12 items-center justify-center rounded-xl', stat.bg)}
                >
                  <stat.icon className={cn('h-6 w-6', stat.color)} aria-hidden="true" />
                </div>
                <TrendingUp className={cn('h-5 w-5', stat.color)} aria-hidden="true" />
              </div>
              <Counter
                target={stat.value}
                duration={1.5}
                className="font-display text-nanobot-text-primary mb-2 text-4xl font-bold md:text-5xl"
              />
              <p className="text-body-sm text-nanobot-text-secondary">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {recentAppointments.length === 0 ? (
              <div className="text-nanobot-text-muted py-8 text-center">
                <Calendar
                  className="text-nanobot-border mx-auto mb-4 h-12 w-12"
                  aria-hidden="true"
                />
                <p className="text-body">No recent appointments</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-nanobot-surface border-nanobot-border flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-nanobot-electric-blue/10 flex h-12 w-12 items-center justify-center rounded-xl">
                        <Stethoscope
                          className="text-nanobot-electric-blue h-6 w-6"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p className="font-body text-nanobot-text-primary font-medium">
                          {apt.patient_name}
                        </p>
                        <p className="text-body-sm text-nanobot-text-secondary">
                          {apt.patient_email}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={cn(
                          'text-body-sm inline-flex items-center rounded-full px-3 py-1 font-medium',
                          apt.status === 'confirmed' &&
                            'bg-nanobot-success/10 text-nanobot-success',
                          apt.status === 'pending' && 'bg-nanobot-warning/10 text-nanobot-warning',
                          apt.status === 'completed' &&
                            'bg-nanobot-electric-blue/10 text-nanobot-electric-blue',
                          apt.status === 'cancelled' && 'bg-nanobot-error/10 text-nanobot-error',
                          apt.status === 'rescheduled' &&
                            'bg-nanobot-text-muted/10 text-nanobot-text-muted'
                        )}
                      >
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </span>
                      <p className="text-body-sm text-nanobot-text-muted mt-1">
                        {new Date(apt.appointment_date).toLocaleDateString()} at{' '}
                        {apt.appointment_time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/appointments"
                className="card hover:border-nanobot-electric-blue/50 p-6 text-center transition-colors"
              >
                <Calendar
                  className="text-nanobot-electric-blue mx-auto mb-3 h-10 w-10"
                  aria-hidden="true"
                />
                <h3 className="text-h3 font-display text-nanobot-text-primary mb-1 font-semibold">
                  Manage Appointments
                </h3>
                <p className="text-body-sm text-nanobot-text-secondary">
                  View, confirm, reschedule
                </p>
              </a>
              <a
                href="/admin/availability"
                className="card hover:border-nanobot-electric-blue/50 p-6 text-center transition-colors"
              >
                <Clock className="text-nanobot-success mx-auto mb-3 h-10 w-10" aria-hidden="true" />
                <h3 className="text-h3 font-display text-nanobot-text-primary mb-1 font-semibold">
                  Set Availability
                </h3>
                <p className="text-body-sm text-nanobot-text-secondary">Working hours, breaks</p>
              </a>
              <a
                href="/admin/content"
                className="card hover:border-nanobot-electric-blue/50 p-6 text-center transition-colors"
              >
                <FileText
                  className="text-nanobot-warning mx-auto mb-3 h-10 w-10"
                  aria-hidden="true"
                />
                <h3 className="text-h3 font-display text-nanobot-text-primary mb-1 font-semibold">
                  Update Content
                </h3>
                <p className="text-body-sm text-nanobot-text-secondary">
                  Case studies, doctor info
                </p>
              </a>
              <a
                href="/admin/seo"
                className="card hover:border-nanobot-electric-blue/50 p-6 text-center transition-colors"
              >
                <TrendingUp
                  className="text-nanobot-electric-blue mx-auto mb-3 h-10 w-10"
                  aria-hidden="true"
                />
                <h3 className="text-h3 font-display text-nanobot-text-primary mb-1 font-semibold">
                  SEO Settings
                </h3>
                <p className="text-body-sm text-nanobot-text-secondary">
                  Meta tags, structured data
                </p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
