'use client';

import React, { useState, createContext, useContext, useEffect } from 'react';
import { ScrollProvider } from '@/lib/animations/ScrollProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BookingModal } from '@/components/ui/BookingModal';
import type { SiteWideSettings } from '@/types';

// 1. Create Context for triggering Booking Modal globally
export const BookingContext = createContext<(reason?: string) => void>(() => {});

export function useBooking() {
  return useContext(BookingContext);
}

export function PublicLayout({
  children,
  siteWide,
}: {
  children: React.ReactNode;
  siteWide?: Partial<SiteWideSettings> | null;
}) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingReason, setBookingReason] = useState('');

  // If the page was loaded via /book-appointment, open the scheduler automatically
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('book') === '1') {
        const bookingReason = params.get('reason') || '';
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBookingReason(bookingReason);
        setBookingOpen(true);
        const url = new URL(window.location.href);
        url.searchParams.delete('book');
        url.searchParams.delete('reason');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, []);

  const handleOpenBooking = (reason = '') => {
    setBookingReason(reason);
    setBookingOpen(true);
  };

  return (
    <BookingContext.Provider value={handleOpenBooking}>
      <ScrollProvider>
        <a
          href="#main-content"
          className="btn btn-primary sr-only z-[1000] focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
        >
          Skip to main content
        </a>

        <Header onOpenBooking={() => handleOpenBooking()} />

        <main id="main-content" className="min-h-screen">
          {children}
        </main>

        <Footer siteSocialLinks={siteWide?.social_links} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialReason={bookingReason}
        />
      </ScrollProvider>
    </BookingContext.Provider>
  );
}
