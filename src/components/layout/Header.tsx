'use client';
import { IMAGES } from '@/lib/imagekit';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { siteData } from '@/data/siteData';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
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
        'font-body bg-dark-bg/85 border-dark-border fixed top-0 right-0 left-0 z-40 border-b py-4 shadow-lg backdrop-blur-md transition-all duration-300'
      )}
    >
      <nav
        className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-12"
        aria-label="Main Navigation"
      >
        {/* Brand Logo (Left) */}
        <Link
          href="/#"
          className="z-[101] flex flex-col"
          aria-label="Dr. Saurabh Biswas Cardiology Home"
        >
          <span className="font-display hover:text-accent flex items-center gap-2 text-sm leading-none font-extrabold tracking-wider text-white transition-colors md:text-base">
            <Image
              src={IMAGES.logo}
              alt="Nanobot Medical"
              width={366}
              height={200}
              className="h-8 w-auto rounded"
              priority
            />
            {siteData.doctor.name.toUpperCase()}
          </span>
          <span className="font-body text-dark-text-secondary mt-1 text-[10px] font-semibold tracking-[0.25em]">
            CONSULTANT INTERVENTION CARDIOLOGIST
          </span>
        </Link>

        {/* Center navigation links */}
        <div className="hidden items-center gap-6 lg:flex">
          {siteData.navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-dark-text-secondary group relative py-1 font-mono text-[12px] tracking-widest uppercase transition-all duration-200 hover:text-[16px] hover:font-bold hover:text-white"
            >
              {item.name}
              <span className="bg-accent absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* Treatments dropdown */}
          <div
            className="group relative"
            onMouseEnter={() => setTreatmentsOpen(true)}
            onMouseLeave={() => setTreatmentsOpen(false)}
          >
            <span className="text-dark-text-secondary relative flex cursor-pointer items-center gap-1 py-1 font-mono text-[12px] tracking-widest uppercase transition-all duration-200 hover:text-[16px] hover:font-bold hover:text-white">
              Treatments
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${treatmentsOpen ? 'rotate-180' : ''}`}
              />
              <span className="bg-accent absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full" />
            </span>
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                treatmentsOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible -translate-y-1 opacity-0'
              }`}
            >
              <div className="border-dark-border bg-dark-panel w-[min(92vw,660px)] rounded-xl border p-6 shadow-2xl">
                <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {siteData.treatmentGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-accent font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                        {group.category}
                      </p>
                      <ul className="mt-2.5 space-y-1">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-dark-text-secondary group/item hover:text-accent relative block rounded-md py-1.5 font-mono text-[12px] tracking-wide transition-all duration-200 hover:text-[13px] hover:font-bold"
                            >
                              {item.name}
                              <span className="bg-accent absolute bottom-0 left-0 block h-[1px] w-0 transition-all duration-300 group-hover/item:w-full" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="hidden items-center lg:flex">
          <button
            onClick={onOpenBooking}
            className="btn btn-primary bg-accent hover:bg-accent-hover cursor-pointer rounded-full px-5 py-2 font-mono text-[11px] font-bold tracking-widest text-white shadow-[0_0_15px_rgba(46,111,158,0.25)] transition-all focus:outline-none"
          >
            BOOK APPOINTMENT
          </button>
        </div>

        {/* Mobile menu trigger button */}
        <button
          className="hover:text-accent cursor-pointer p-2 text-white transition-colors lg:hidden"
          onClick={() => {
            if (mobileMenuOpen) setTreatmentsOpen(false);
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="bg-dark-panel border-dark-border overflow-hidden border-t shadow-xl lg:hidden"
          >
            <div className="space-y-4 px-6 py-8">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-dark-text-secondary border-dark-border/40 block border-b py-2.5 font-mono text-[12px] font-bold tracking-widest uppercase hover:text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-dark-border/40 border-b py-1">
                <button
                  onClick={() => setTreatmentsOpen(!treatmentsOpen)}
                  aria-expanded={treatmentsOpen}
                  aria-controls="mobile-treatments"
                  className="text-dark-text-secondary flex w-full items-center justify-between py-2.5 font-mono text-[12px] font-bold tracking-widest uppercase hover:text-white"
                >
                  Treatments
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${treatmentsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  id="mobile-treatments"
                  className={`overflow-hidden transition-all duration-300 ${
                    treatmentsOpen ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="space-y-4 pt-1 pb-2">
                    {siteData.treatmentGroups.map((group) => (
                      <div key={group.category}>
                        <p className="text-accent font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                          {group.category}
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-dark-text-secondary hover:text-accent group/item relative block py-1.5 pr-1 pl-3 font-mono text-[12px] tracking-wider transition-all duration-200 hover:text-[13px] hover:font-bold"
                              >
                                {item.name}
                                <span className="bg-accent absolute bottom-0 left-3 block h-[1px] w-0 transition-all duration-300 group-hover/item:w-full" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn btn-primary bg-accent hover:bg-accent-hover mt-6 w-full rounded-full py-3 tracking-widest text-white"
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
