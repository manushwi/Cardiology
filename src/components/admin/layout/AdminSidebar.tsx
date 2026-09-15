'use client';
import { IMAGES } from '@/lib/imagekit';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  Star,
  FileText,
  ImageIcon,
  Award,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Video,
  ExternalLink,
} from 'lucide-react';
import Image from 'next/image';

const SITE_URL = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';

const adminNavigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: Calendar },
  { name: 'Availability', href: '/admin/availability', icon: Clock },
  { name: 'Reviews', href: '/admin/reviews', icon: Star },
  { name: 'Profile', href: '/admin/content', icon: FileText },
  { name: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
  { name: 'Certificates & Awards', href: '/admin/certificates', icon: Award },
  { name: 'Media Links', href: '/admin/media-links', icon: Video },
  { name: 'SEO', href: '/admin/seo', icon: Settings },
];

export default function AdminSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/login', { method: 'DELETE' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#0C0D0B' }}>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed left-0 z-50 flex h-screen flex-col border-r transition-all duration-300 md:relative ${
          collapsed ? 'max-md:w-64 md:w-20' : 'w-64'
        } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        style={{
          backgroundColor: '#161714',
          borderColor: 'rgba(255,255,255,0.06)',
        }}
      >
        <div
          className="flex h-[72px] items-center justify-between border-b px-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <Link href="/admin" className="flex items-center gap-2">
            <Image
              src={IMAGES.logo}
              alt="Dr. Saurabh Biswas"
              width={366}
              height={200}
              className="h-8 w-auto rounded"
            />
            <span
              className={
                collapsed
                  ? 'hidden text-base font-semibold text-white/85 md:block'
                  : 'text-base font-semibold text-white/85'
              }
            >
              Dr. Saurabh Biswas
            </span>
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden p-2 text-white/55 hover:text-white/60 md:block"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
          {adminNavigation.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive ? 'text-white/85' : 'text-white/60 hover:text-white/80'
                }`}
                style={
                  isActive
                    ? { backgroundColor: 'rgba(46,111,158,0.15)', color: 'var(--accent)' }
                    : undefined
                }
              >
                <item.icon className="h-[18px] w-[18px] shrink-0" />
                <span className={collapsed ? 'hidden md:inline' : ''}>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <button
            onClick={handleSignOut}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/60 transition-colors hover:text-[#EF4444] ${
              collapsed ? 'md:justify-center' : ''
            }`}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            <span className={collapsed ? 'hidden md:inline' : ''}>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b px-4 md:px-8"
          style={{ backgroundColor: '#161714', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <button className="p-2 text-white/60 md:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-white/60 transition-colors hover:text-white/90 md:inline-flex"
              style={{ backgroundColor: 'rgba(46,111,158,0.12)', color: 'var(--accent)' }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View live site
            </a>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg p-2 text-white/60 transition-colors hover:text-white/90 md:hidden"
              aria-label="View live site"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
