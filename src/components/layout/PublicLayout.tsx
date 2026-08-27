'use client';

import React, { useState, createContext, useContext } from 'react';
import { ScrollProvider } from '@/lib/animations/ScrollProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BookingModal } from '@/components/ui/BookingModal';

// 1. Create Context for triggering Booking Modal globally
export const BookingContext = createContext<(reason?: string) => void>(() => {});

export function useBooking() {
  return useContext(BookingContext);
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingReason, setBookingReason] = useState('');

  const handleOpenBooking = (reason = '') => {
    setBookingReason(reason);
    setBookingOpen(true);
  };

  return (
    <BookingContext.Provider value={handleOpenBooking}>
      <ScrollProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[1000] btn btn-primary"
        >
          Skip to main content
        </a>
        
        <Header onOpenBooking={() => handleOpenBooking()} />
        
        <main id="main-content" className="min-h-screen pt-20 md:pt-24">
          {children}
        </main>

        <Footer />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialReason={bookingReason}
        />
      </ScrollProvider>
    </BookingContext.Provider>
  );
}