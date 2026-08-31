'use client';

import React from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Heart,
  ShieldAlert,
  MessageSquare,
} from 'lucide-react';
import { siteData } from '@/data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-dark-bg border-dark-border font-body relative border-t text-white"
      role="contentinfo"
    >
      {/* Mega Footer Layout */}
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Logo & Info column */}
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/#"
              className="flex items-center gap-2"
              aria-label="Dr. Saurabh Biswas Cardiology Home"
            >
              <Heart className="text-accent-red h-5 w-5 fill-current" />
              <span className="font-display text-lg font-extrabold tracking-wider text-white">
                DR. SAURABH BISWAS
              </span>
            </Link>

            <p className="text-dark-text-secondary max-w-sm text-xs leading-relaxed font-light">
              Personalized, evidence-based cardiology consulting and advanced cardiovascular
              interventions. Restoring patient quality of life with precise diagnostics.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href={siteData.doctor.social_links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href={siteData.doctor.social_links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a
                href={siteData.doctor.social_links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-text-secondary hover:text-accent-red transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links sitemaps */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] font-bold tracking-widest text-white uppercase">
                CLINIC PAGES
              </h3>
              <ul className="space-y-2.5">
                {siteData.navigation.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-dark-text-secondary hover:text-accent-red font-mono text-xs tracking-wider transition-colors"
                    >
                      {link.name.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-[10px] font-bold tracking-widest text-white uppercase">
                HOURS
              </h3>
              <ul className="text-dark-text-secondary space-y-2 text-xs font-light">
                {siteData.doctor.workingHours.map((wh, idx) => (
                  <li key={idx}>
                    <p className="font-semibold text-white">{wh.days}</p>
                    <p className="mt-0.5 font-mono text-[11px]">{wh.hours}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info column */}
          <div className="space-y-6 lg:col-span-5" id="contact">
            <h3 className="font-mono text-[10px] font-bold tracking-widest text-white uppercase">
              CONTACT & ADDRESS
            </h3>

            <div className="text-dark-text-secondary space-y-3.5 text-xs font-light">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent-red mt-0.5 h-4.5 w-4.5 flex-shrink-0" />
                <address className="leading-relaxed not-italic">{siteData.doctor.address}</address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-accent-red h-4.5 w-4.5 flex-shrink-0" />
                <a
                  href={`tel:${siteData.doctor.phone}`}
                  className="hover:text-accent-red font-mono transition-colors"
                >
                  {siteData.doctor.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-accent-red h-4.5 w-4.5 flex-shrink-0" />
                <a
                  href={`mailto:${siteData.doctor.email}`}
                  className="hover:text-accent-red font-mono transition-colors"
                >
                  {siteData.doctor.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href={`tel:${siteData.doctor.phone}`}
                className="btn border-dark-border hover:border-accent-red bg-dark-panel flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[9px] font-semibold tracking-wider text-white transition-all"
              >
                <Phone className="text-accent-red h-3.5 w-3.5" />
                CALL CLINIC
              </a>
              <a
                href={`https://wa.me/${siteData.doctor.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border-dark-border hover:border-accent-red bg-dark-panel flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[9px] font-semibold tracking-wider text-white transition-all"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                WHATSAPP CHAT
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer block */}
        <div className="border-dark-border text-dark-text-secondary mt-16 flex flex-col items-center justify-between gap-6 border-t pt-8 text-[10px] leading-relaxed font-light sm:flex-row">
          <p>© {currentYear} Dr. Saurabh Biswas. All rights reserved.</p>
          <div className="flex max-w-xl items-start gap-3 sm:items-center sm:text-right">
            <ShieldAlert className="text-accent-red mt-0.5 h-4 w-4 flex-shrink-0 sm:mt-0" />
            <p className="italic">
              Medical Disclaimer: The clinical visualizations and health notes presented on this
              site are for educational purposes. Results may vary. Consult a physician for custom
              diagnoses.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
