'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Star,
} from 'lucide-react';

const adminNavigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: Calendar },
  { name: 'Availability', href: '/admin/availability', icon: Users },
  { name: 'Reviews', href: '/admin/reviews', icon: Star },
  { name: 'Content', href: '/admin/content', icon: FileText },
  { name: 'SEO', href: '/admin/seo', icon: Settings },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/login', { method: 'DELETE' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <div className="bg-nanobot-black flex min-h-screen">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-nanobot-black/50 fixed inset-0 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : sidebarCollapsed ? -280 : 0 }}
        className={cn(
          'bg-nanobot-charcoal border-nanobot-border fixed z-50 flex h-screen flex-col border-r transition-all duration-300 md:relative',
          sidebarCollapsed ? 'w-20' : 'w-72'
        )}
        style={{ width: sidebarCollapsed ? '5rem' : '18rem' }}
      >
        <div className="border-nanobot-border flex h-20 items-center justify-between border-b px-4">
          <Link
            href="/admin"
            className="flex items-center gap-2"
            aria-label="Nanobot Medical Admin"
          >
            <Stethoscope className="text-nanobot-electric-blue h-7 w-7" aria-hidden="true" />
            {!sidebarCollapsed && (
              <span className="font-display text-nanobot-text-primary text-xl font-bold">
                Nanobot Admin
              </span>
            )}
          </Link>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-nanobot-text-muted hover:text-nanobot-text-primary p-2 md:hidden"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          {adminNavigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200',
                  'group',
                  isActive
                    ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue'
                    : 'text-nanobot-text-secondary hover:text-nanobot-text-primary hover:bg-nanobot-surface-elevated'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && (
                  <span className="font-body text-body font-medium">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-nanobot-border border-t p-3">
          <button
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200',
              'text-nanobot-text-secondary hover:text-nanobot-error hover:bg-nanobot-error/10',
              sidebarCollapsed && 'justify-center'
            )}
            onClick={handleSignOut}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span className="font-body text-body font-medium">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div
        className={cn('flex min-w-0 flex-1 flex-col', sidebarCollapsed ? 'md:ml-20' : 'md:ml-72')}
      >
        <header className="bg-nanobot-charcoal border-nanobot-border sticky top-0 z-30 flex h-20 items-center justify-between border-b px-4 md:px-8">
          <button
            className="text-nanobot-text-primary hover:text-nanobot-electric-blue p-2 md:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-4">
            <div className="bg-nanobot-surface border-nanobot-border hidden items-center gap-3 rounded-lg border px-3 py-2 sm:flex">
              <Stethoscope className="text-nanobot-electric-blue h-5 w-5" aria-hidden="true" />
              <span className="text-body-sm text-nanobot-text-secondary">Admin Panel</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
