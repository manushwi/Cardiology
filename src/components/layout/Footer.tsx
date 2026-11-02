'use client';
import { IMAGES } from '@/lib/imagekit';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ShieldAlert,
  MessageSquare,
} from 'lucide-react';
import Image from 'next/image';
import { siteData } from '@/data/siteData';
import type { SiteSocialLinks } from '@/types';

interface FooterProps {
  siteSocialLinks?: SiteSocialLinks;
}

export function Footer({ siteSocialLinks }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const [address, setAddress] = useState(siteData.doctor.address);
  const [phone, setPhone] = useState(siteData.doctor.phone);
  const [email, setEmail] = useState(siteData.doctor.email);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [socialLinks, setSocialLinks] = useState<SiteSocialLinks>({
    linkedin: siteData.doctor.social_links.linkedin,
    facebook: siteData.doctor.social_links.facebook,
    instagram: siteData.doctor.social_links.instagram,
    youtube: siteData.doctor.social_links.youtube,
    ...siteSocialLinks,
  });

  useEffect(() => {
    let cancelled = false;
    fetch('/api/doctor-profile', { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (cancelled || !json.success || !json.data) return;
        const p = json.data;
        const liveAddress =
          p.clinic_address || p.contact_details?.address || siteData.doctor.address;
        setAddress(liveAddress);
        if (p.contact_details?.phone) setPhone(p.contact_details.phone);
        if (p.contact_details?.email) setEmail(p.contact_details.email);
        if (p.clinic_lat != null) setLat(p.clinic_lat);
        if (p.clinic_lng != null) setLng(p.clinic_lng);
        if (p.social_links && typeof p.social_links === 'object') {
          setSocialLinks((prev) => ({ ...prev, ...p.social_links }));
        }
      })
      .catch(() => {
        /* keep defaults */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const mapQuery =
    lat != null && lng != null ? `${lat},${lng}` : address ? encodeURIComponent(address) : null;
  const mapSrc = mapQuery
    ? `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`
    : undefined;
  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const linkedinUrl = socialLinks.linkedin?.trim();
  const facebookUrl = socialLinks.facebook?.trim();
  const instagramUrl = socialLinks.instagram?.trim();
  const youtubeUrl = socialLinks.youtube?.trim();

  return (
    <footer
      className="bg-dark-bg border-dark-border font-body relative border-t text-white"
      role="contentinfo"
    >
      {/* Mega Footer Layout */}
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Logo & Info column */}
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/#"
              className="flex items-center gap-2"
              aria-label="Dr. Saurabh Biswas Cardiology Home"
            >
              <Image
                src={IMAGES.logo}
                alt="Nanobot Medical"
                width={366}
                height={200}
                className="h-10 w-auto rounded"
              />
              <span className="font-display text-lg font-extrabold tracking-wider text-white">
                DR. SAURABH BISWAS
              </span>
            </Link>

            <p className="text-dark-text-secondary max-w-sm text-xs leading-relaxed font-light">
              Personalized, evidence-based cardiology consulting and advanced cardiovascular
              interventions. Restoring patient quality of life with precise diagnostics.
            </p>

            {(linkedinUrl || facebookUrl || instagramUrl || youtubeUrl) && (
              <div className="flex gap-4 pt-2">
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-text-secondary hover:text-accent transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                )}
                {facebookUrl && (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-text-secondary hover:text-accent transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4.5 w-4.5" />
                  </a>
                )}
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-text-secondary hover:text-accent transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4.5 w-4.5" />
                  </a>
                )}
                {youtubeUrl && (
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-text-secondary hover:text-accent transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="h-4.5 w-4.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick links sitemaps */}
          <div className="grid lg:col-span-3">
            <div className="space-y-4">
              <h3 className="font-mono text-[12px] font-bold tracking-widest text-white uppercase">
                CLINIC PAGES
              </h3>
              <ul className="space-y-2.5">
                {siteData.navigation.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-dark-text-secondary hover:text-accent font-mono text-xs tracking-wider transition-colors"
                    >
                      {link.name.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info column */}
          <div className="space-y-6 md:col-span-2 lg:col-span-5" id="contact">
            <h3 className="font-mono text-[12px] font-bold tracking-widest text-white uppercase">
              CONTACT & ADDRESS
            </h3>

            <div className="text-dark-text-secondary space-y-3.5 text-xs font-light">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent mt-0.5 h-4.5 w-4.5 flex-shrink-0" />
                <address className="leading-relaxed not-italic">{address}</address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-accent h-4.5 w-4.5 flex-shrink-0" />
                <a href={telHref} className="hover:text-accent font-mono transition-colors">
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-accent h-4.5 w-4.5 flex-shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-accent font-mono transition-colors"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={telHref}
                className="btn border-dark-border hover:border-accent bg-dark-panel flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-white transition-all"
              >
                <Phone className="text-accent h-3.5 w-3.5" />
                CALL CLINIC
              </a>
              <a
                href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border-dark-border hover:border-accent bg-dark-panel flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-white transition-all"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                WHATSAPP CHAT
              </a>
            </div>

            {/* Location Map */}
            {mapSrc && (
              <div className="border-dark-border overflow-hidden rounded-2xl border pt-2">
                <div className="flex items-center gap-2 px-4 py-3">
                  <MapPin className="text-accent h-4 w-4" />
                  <h4 className="font-mono text-[12px] font-bold tracking-widest text-white uppercase">
                    Clinic Location
                  </h4>
                </div>
                <iframe
                  title="Clinic location map"
                  src={mapSrc}
                  width="100%"
                  height="220"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            )}
          </div>
        </div>

        {/* Legal Disclaimer block */}
        <div className="border-dark-border text-dark-text-secondary mt-16 flex flex-col items-center justify-between gap-6 border-t pt-8 text-[12px] leading-relaxed font-light sm:flex-row">
          <p>© {currentYear} Dr. Saurabh Biswas. All rights reserved.</p>
          <div className="flex max-w-xl items-start gap-3 sm:items-center sm:text-right">
            <ShieldAlert className="text-accent mt-0.5 h-4 w-4 flex-shrink-0 sm:mt-0" />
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
