'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/ScrollAnimated';
import { siteData } from '@/data/siteData';

const helpLinks: { label: string; href: string }[] = [
  { label: 'Orthopedic', href: '/#services' },
  { label: 'Gynecology', href: '/#services' },
  { label: 'Dentistry', href: '/#services' },
  { label: 'Neurology', href: '/#services' },
  { label: 'Cardiology', href: '/#services' },
  { label: 'Urology', href: '/#services' },
  { label: 'Surgery', href: '/#services' },
  { label: 'Dermatology', href: '/#services' },
  { label: 'Medical Devices', href: '/#services' },
];

export function WhoWeHelp() {
  return (
    <section className="bg-dark-bg py-24 text-white md:py-32" aria-labelledby="who-help-heading">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="max-w-3xl">
          <Reveal variant="slide-up">
            <h2 id="who-help-heading" className="ref-title-2">
              Who we help?
            </h2>
          </Reveal>
          <Reveal variant="slide-up" delay={0.1}>
            <div className="mt-8 space-y-6 text-[2.2rem] leading-[1.4] font-light text-white">
              <p>
                For educational purposes, our specialists visualize cardiological diagnostics,
                devices and treatment processes, and build interactive simulations for practical
                studies. Similar animated assets can also be used during Ph.D. protections or
                medical presentations.
              </p>
              <p>
                To conveniently educate patients, we turn the most complex medical concepts into
                easily digestible information.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="bg-dark-border border-dark-border mt-16 grid gap-px border sm:grid-cols-2 lg:grid-cols-3">
          {helpLinks.map((l, i) => (
            <Reveal key={l.label} variant="fade" delay={i * 0.03}>
              <a
                href={l.href}
                className="group bg-dark-bg hover:bg-dark-panel flex items-center justify-between gap-4 px-6 py-8 transition-colors"
              >
                <span className="font-display group-hover:text-accent-red text-xl tracking-wide text-white uppercase transition-colors md:text-2xl">
                  {l.label}
                </span>
                <ArrowRight className="text-accent-red h-5 w-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            </Reveal>
          ))}
        </div>
        <a className="ref-link mt-10" href="#services">
          {siteData.doctor.name.split(' ')[0]} cardiology services
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
