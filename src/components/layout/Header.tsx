'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteData } from '@/data/siteData';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-body',
        scrolled
          ? 'bg-dark-bg/85 backdrop-blur-md border-b border-dark-border shadow-lg py-4'
          : 'bg-transparent border-b border-transparent py-6'
      )}
    >
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-12" aria-label="Main Navigation">
        
        {/* Brand Logo (Left) */}
        <Link href="/#" className="flex flex-col z-[101]" aria-label="Dr. Saurabh Biswas Cardiology Home">
          <span className="font-display text-sm md:text-base font-extrabold text-white tracking-wider leading-none flex items-center gap-2 hover:text-accent-red transition-colors">
            <Heart className="w-4.5 h-4.5 text-accent-red fill-current" />
            {siteData.doctor.name.toUpperCase()}
          </span>
          <span className="font-body text-[8px] text-dark-text-secondary tracking-[0.25em] font-semibold mt-1">
            CONSULTANT CARDIOLOGIST
          </span>
        </Link>

        {/* Center navigation links */}
        <div className="hidden lg:flex items-center gap-6">
          {siteData.navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[10px] font-mono tracking-widest text-dark-text-secondary hover:text-white transition-colors duration-200 uppercase relative py-1 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-red group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right CTA Button */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={onOpenBooking}
            className="btn btn-primary px-5 py-2 text-[9px] font-mono tracking-widest font-bold focus:outline-none cursor-pointer bg-accent-red text-white hover:bg-accent-red-hover rounded-full transition-all shadow-[0_0_15px_rgba(180,35,24,0.25)]"
          >
            BOOK APPOINTMENT
          </button>
        </div>

        {/* Mobile menu trigger button */}
        <button
          className="lg:hidden p-2 text-white hover:text-accent-red transition-colors cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-dark-panel border-t border-dark-border shadow-xl"
          >
            <div className="px-6 py-8 space-y-4">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2.5 text-[10px] font-mono font-bold tracking-widest text-dark-text-secondary hover:text-white uppercase border-b border-dark-border/40"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full btn btn-primary mt-6 py-3 tracking-widest bg-accent-red text-white hover:bg-accent-red-hover rounded-full"
              >
                BOOK APPOINTMENT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}