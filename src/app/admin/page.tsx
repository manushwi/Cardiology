import { Metadata } from 'next';
import { getDashboardStats } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Counter } from '@/components/animation/ScrollAnimated';
import { cn } from '@/lib/utils';
import { Stethoscope, Calendar, Clock, CheckCircle, XCircle, AlertTriangle, TrendingUp, FileText } from 'lucide-react';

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
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-h1 font-display font-bold text-nanobot-text-primary">Dashboard</h1>
          <p className="text-body text-nanobot-text-secondary mt-1">Welcome back. Here&apos;s an overview of your practice.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-transparent to-nanobot-electric-blue/5 rounded-full -translate-x-1/2 translate-y-1/2" aria-hidden="true" />
            <CardContent className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                  <stat.icon className={cn('w-6 h-6', stat.color)} aria-hidden="true" />
                </div>
                <TrendingUp className={cn('w-5 h-5', stat.color)} aria-hidden="true" />
              </div>
              <Counter
                target={stat.value}
                duration={1.5}
                className="text-4xl md:text-5xl font-display font-bold text-nanobot-text-primary mb-2"
              />
              <p className="text-body-sm text-nanobot-text-secondary">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {recentAppointments.length === 0 ? (
              <div className="text-center py-8 text-nanobot-text-muted">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-nanobot-border" aria-hidden="true" />
                <p className="text-body">No recent appointments</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 bg-nanobot-surface rounded-lg border border-nanobot-border">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-nanobot-electric-blue/10 flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-nanobot-electric-blue" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-body font-medium text-nanobot-text-primary">{apt.patient_name}</p>
                        <p className="text-body-sm text-nanobot-text-secondary">{apt.patient_email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        'inline-flex items-center px-3 py-1 rounded-full text-body-sm font-medium',
                        apt.status === 'confirmed' && 'bg-nanobot-success/10 text-nanobot-success',
                        apt.status === 'pending' && 'bg-nanobot-warning/10 text-nanobot-warning',
                        apt.status === 'completed' && 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue',
                        apt.status === 'cancelled' && 'bg-nanobot-error/10 text-nanobot-error',
                        apt.status === 'rescheduled' && 'bg-nanobot-text-muted/10 text-nanobot-text-muted'
                      )}>
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </span>
                      <p className="text-body-sm text-nanobot-text-muted mt-1">
                        {new Date(apt.appointment_date).toLocaleDateString()} at {apt.appointment_time}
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
              <a href="/admin/appointments" className="card p-6 text-center hover:border-nanobot-electric-blue/50 transition-colors">
                <Calendar className="w-10 h-10 mx-auto mb-3 text-nanobot-electric-blue" aria-hidden="true" />
                <h3 className="text-h3 font-display font-semibold text-nanobot-text-primary mb-1">Manage Appointments</h3>
                <p className="text-body-sm text-nanobot-text-secondary">View, confirm, reschedule</p>
              </a>
              <a href="/admin/availability" className="card p-6 text-center hover:border-nanobot-electric-blue/50 transition-colors">
                <Clock className="w-10 h-10 mx-auto mb-3 text-nanobot-success" aria-hidden="true" />
                <h3 className="text-h3 font-display font-semibold text-nanobot-text-primary mb-1">Set Availability</h3>
                <p className="text-body-sm text-nanobot-text-secondary">Working hours, breaks</p>
              </a>
              <a href="/admin/content" className="card p-6 text-center hover:border-nanobot-electric-blue/50 transition-colors">
                <FileText className="w-10 h-10 mx-auto mb-3 text-nanobot-warning" aria-hidden="true" />
                <h3 className="text-h3 font-display font-semibold text-nanobot-text-primary mb-1">Update Content</h3>
                <p className="text-body-sm text-nanobot-text-secondary">Case studies, doctor info</p>
              </a>
              <a href="/admin/seo" className="card p-6 text-center hover:border-nanobot-electric-blue/50 transition-colors">
                <TrendingUp className="w-10 h-10 mx-auto mb-3 text-nanobot-electric-blue" aria-hidden="true" />
                <h3 className="text-h3 font-display font-semibold text-nanobot-text-primary mb-1">SEO Settings</h3>
                <p className="text-body-sm text-nanobot-text-secondary">Meta tags, structured data</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}