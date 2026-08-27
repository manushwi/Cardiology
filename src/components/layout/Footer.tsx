'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Heart, ShieldAlert, MessageSquare } from 'lucide-react';
import { siteData } from '@/data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [showConsent, setShowConsent] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('dr_biswas_cookie_consent');
    }
    return false;
  });

  const handleAcceptConsent = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('dr_biswas_cookie_consent', 'accepted');
      setShowConsent(false);
    }
  };

  return (
    <footer className="bg-dark-bg border-t border-dark-border font-body relative text-white" role="contentinfo">
      
      {/* Mega Footer Layout */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Logo & Info column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/#" className="flex items-center gap-2" aria-label="Dr. Saurabh Biswas Cardiology Home">
              <Heart className="w-5 h-5 text-accent-red fill-current" />
              <span className="font-display text-lg font-extrabold tracking-wider text-white">DR. SAURABH BISWAS</span>
            </Link>
            
            <p className="text-xs text-dark-text-secondary max-w-sm leading-relaxed font-light">
              Personalized, evidence-based cardiology consulting and advanced cardiovascular interventions. Restoring patient quality of life with precise diagnostics.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href={siteData.doctor.social_links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                href={siteData.doctor.social_links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a
                href={siteData.doctor.social_links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links sitemaps */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-[10px] font-mono tracking-widest font-bold text-white uppercase">
                CLINIC PAGES
              </h3>
              <ul className="space-y-2.5">
                {siteData.navigation.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs text-dark-text-secondary hover:text-accent-red transition-colors font-mono tracking-wider"
                    >
                      {link.name.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-mono tracking-widest font-bold text-white uppercase">
                HOURS
              </h3>
              <ul className="space-y-2 text-xs text-dark-text-secondary font-light">
                {siteData.doctor.workingHours.map((wh, idx) => (
                  <li key={idx}>
                    <p className="font-semibold text-white">{wh.days}</p>
                    <p className="text-[11px] font-mono mt-0.5">{wh.hours}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info column */}
          <div className="lg:col-span-5 space-y-6" id="contact">
            <h3 className="text-[10px] font-mono tracking-widest font-bold text-white uppercase">
              CONTACT & ADDRESS
            </h3>
            
            <div className="space-y-3.5 text-xs text-dark-text-secondary font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-accent-red mt-0.5 flex-shrink-0" />
                <address className="not-italic leading-relaxed">
                  {siteData.doctor.address}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-accent-red flex-shrink-0" />
                <a href={`tel:${siteData.doctor.phone}`} className="hover:text-accent-red transition-colors font-mono">
                  {siteData.doctor.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-accent-red flex-shrink-0" />
                <a href={`mailto:${siteData.doctor.email}`} className="hover:text-accent-red transition-colors font-mono">
                  {siteData.doctor.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href={`tel:${siteData.doctor.phone}`}
                className="btn border border-dark-border hover:border-accent-red text-white flex items-center justify-center gap-2 text-[9px] font-mono tracking-wider font-semibold py-2.5 px-4 rounded-full bg-dark-panel transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-accent-red" />
                CALL CLINIC
              </a>
              <a
                href={`https://wa.me/${siteData.doctor.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-dark-border hover:border-accent-red text-white flex items-center justify-center gap-2 text-[9px] font-mono tracking-wider font-semibold py-2.5 px-4 rounded-full bg-dark-panel transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                WHATSAPP CHAT
              </a>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer block */}
        <div className="mt-16 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] text-dark-text-secondary font-light leading-relaxed">
          <p>© {currentYear} Dr. Saurabh Biswas. All rights reserved.</p>
          <div className="max-w-xl sm:text-right flex gap-3 items-start sm:items-center">
            <ShieldAlert className="w-4 h-4 text-accent-red flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="italic">
              Medical Disclaimer: The clinical visualizations and health notes presented on this site are for educational purposes. Results may vary. Consult a physician for custom diagnoses.
            </p>
          </div>
        </div>

      </div>

      {/* Sticky Cookie Consent Bar */}
      <AnimatePresence>
        {showConsent && (
          <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="max-w-4xl mx-auto bg-dark-panel border border-dark-border p-4 rounded-lg shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto z-50 text-white"
            >
              <div className="flex items-start sm:items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-accent-red flex-shrink-0 mt-0.5 sm:mt-0" />
                <p className="text-[11px] text-dark-text-secondary font-light leading-relaxed">
                  We use cookies and mock database identifiers to prevent double-booking and secure slots local-time conversions. By browsing this clinical Practice Page, you consent to our security policies.
                </p>
              </div>

              <button
                onClick={handleAcceptConsent}
                className="btn px-5 py-2 text-[10px] font-mono tracking-widest font-bold bg-accent-red hover:bg-accent-red-hover rounded-full transition-colors focus:outline-none cursor-pointer text-white"
              >
                ACCEPT CONSENT
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}