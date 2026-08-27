'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Calendar, Users, FileText, Settings, LogOut, Menu, X, ChevronLeft, ChevronRight, Stethoscope } from 'lucide-react';

const adminNavigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: Calendar },
  { name: 'Availability', href: '/admin/availability', icon: Users },
  { name: 'Content', href: '/admin/content', icon: FileText },
  { name: 'SEO', href: '/admin/seo', icon: Settings },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-nanobot-black flex">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-nanobot-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : (sidebarCollapsed ? -280 : 0) }}
        className={cn(
          'fixed md:relative z-50 h-screen bg-nanobot-charcoal border-r border-nanobot-border transition-all duration-300 flex flex-col',
          sidebarCollapsed ? 'w-20' : 'w-72'
        )}
        style={{ width: sidebarCollapsed ? '5rem' : '18rem' }}
      >
        <div className="flex items-center justify-between h-20 px-4 border-b border-nanobot-border">
          <Link href="/admin" className="flex items-center gap-2" aria-label="Nanobot Medical Admin">
            <Stethoscope className="w-7 h-7 text-nanobot-electric-blue" aria-hidden="true" />
            {!sidebarCollapsed && (
              <span className="font-display text-xl font-bold text-nanobot-text-primary">Nanobot Admin</span>
            )}
          </Link>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="md:hidden p-2 text-nanobot-text-muted hover:text-nanobot-text-primary"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
          >
            {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
          {adminNavigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                  'group',
                  isActive
                    ? 'bg-nanobot-electric-blue/10 text-nanobot-electric-blue'
                    : 'text-nanobot-text-secondary hover:text-nanobot-text-primary hover:bg-nanobot-surface-elevated'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && <span className="font-body text-body font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-nanobot-border">
          <button
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
              'text-nanobot-text-secondary hover:text-nanobot-error hover:bg-nanobot-error/10',
              sidebarCollapsed && 'justify-center'
            )}
            onClick={() => {}}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span className="font-body text-body font-medium">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className={cn('flex-1 flex flex-col min-w-0', sidebarCollapsed ? 'md:ml-20' : 'md:ml-72')}>
        <header className="h-20 bg-nanobot-charcoal border-b border-nanobot-border flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
          <button
            className="md:hidden p-2 text-nanobot-text-primary hover:text-nanobot-electric-blue"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-3 py-2 bg-nanobot-surface rounded-lg border border-nanobot-border">
              <Stethoscope className="w-5 h-5 text-nanobot-electric-blue" aria-hidden="true" />
              <span className="text-body-sm text-nanobot-text-secondary">Admin Panel</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}