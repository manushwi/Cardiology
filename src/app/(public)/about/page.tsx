import type { Metadata } from 'next';
import {
  GraduationCap,
  Award,
  Briefcase,
  HeartPulse,
  Stethoscope,
  BadgeCheck,
  MapPin,
  Mail,
  Phone,
  Wrench,
  Languages,
} from 'lucide-react';
import { CV_DEFAULTS } from '@/lib/profile-defaults';
import { getDoctorProfile } from '@/lib/supabase/queries';

export const metadata: Metadata = {
  title: 'About Dr. Saurabh Biswas',
  description:
    'Portfolio and credentials of Dr. Saurabh Biswas, Consultant Interventional Cardiologist — education, experience, skills, and clinical specializations.',
};

const stats = [
  { value: '5+', label: 'Years of Experience' },
  { value: '4+', label: 'Hospitals & Roles' },
  { value: '3', label: 'Degrees (MBBS, MD, DrNB)' },
  { value: '5', label: 'Clinical Skills' },
];

const education_fallback = CV_DEFAULTS.education;
const qualifications_fallback = CV_DEFAULTS.qualifications;
const experience_fallback = CV_DEFAULTS.experience;
const specializations_fallback = CV_DEFAULTS.specializations;
const skills_fallback = CV_DEFAULTS.skills;
const languages_fallback = CV_DEFAULTS.languages;

export default async function AboutPage() {
  // Load the live profile from the DB, falling back to CV defaults everywhere
  // that has not yet been saved/edited by the admin.
  let profileJson: Awaited<ReturnType<typeof getDoctorProfile>> = null;
  try {
    profileJson = await getDoctorProfile();
  } catch {
    profileJson = null;
  }

  const p = profileJson ?? ({} as NonNullable<typeof profileJson>);

  const profile = {
    photo: p.profile_image || CV_DEFAULTS.photo,
    name: p.name || CV_DEFAULTS.name,
    title: p.title || CV_DEFAULTS.title,
    tagline: p.tagline || CV_DEFAULTS.tagline,
    location: p.location || CV_DEFAULTS.location,
    email: p.contact_details?.email || CV_DEFAULTS.email,
    phone: p.contact_details?.phone || CV_DEFAULTS.phone,
    bio: p.biography || CV_DEFAULTS.bio,
  };

  const education = p.education?.length ? p.education : education_fallback;
  const qualifications = p.qualifications?.length ? p.qualifications : qualifications_fallback;
  const experience = p.experience?.length ? p.experience : experience_fallback;
  const specializations = p.specializations?.length
    ? p.specializations
    : specializations_fallback;
  const skills = p.skills?.length ? p.skills : skills_fallback;
  const languages = p.languages?.length ? p.languages : languages_fallback;

  return (
    <div className="bg-dark-bg text-white">
      {/* HERO / PROFILE HEADER */}
      <section className="bg-dark-bg px-6 pt-32 pb-16 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            Doctor's Portfolio · About the Doctor
          </p>
          <div className="grid items-start gap-8 md:grid-cols-[240px_1fr] md:gap-12">
            <div>
              <div className="mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border border-dark-border bg-dark-panel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div>
              <h1 className="ref-title-2 !mb-3">{profile.name}</h1>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {profile.title}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dark-text-secondary">
                {profile.tagline}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-dark-text-secondary">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" /> {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-accent" /> {profile.email}
                </a>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-accent" /> {profile.phone}
                </span>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-dark-border pt-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-dark-border bg-dark-panel p-5">
                <p className="font-display text-3xl font-extrabold text-accent">{s.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-dark-text-secondary">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="bg-dark-panel px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <Stethoscope className="h-4 w-4" /> Biography
          </p>
          <h2 className="ref-title-2">About The Doctor</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-dark-text-secondary">{profile.bio}</p>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <GraduationCap className="h-4 w-4" /> Education & Training
          </p>
          <h2 className="ref-title-2">Education</h2>
          <div className="space-y-4">
            {education.map((e) => (
              <div
                key={e.degree}
                className="rounded-2xl border border-dark-border bg-dark-panel p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{e.degree}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {e.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-accent">{e.school}</p>
                <p className="mt-2 text-sm leading-relaxed text-dark-text-secondary">{e.detail}</p>
                {e.research && (
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{e.research}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALIFICATIONS & CERTIFICATIONS */}
      <section className="bg-dark-panel px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <BadgeCheck className="h-4 w-4" /> Credentials
          </p>
          <h2 className="ref-title-2">Qualifications & Certifications</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {qualifications.map((q) => (
              <div
                key={q}
                className="flex items-center gap-3 rounded-2xl border border-dark-border bg-dark-bg p-5"
              >
                <Award className="h-5 w-5 shrink-0 text-accent" />
                <p className="text-sm text-white/85">{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <Wrench className="h-4 w-4" /> Clinical & Professional
          </p>
          <h2 className="ref-title-2">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-dark-border bg-dark-panel px-4 py-2 text-sm text-white/80"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL EXPERIENCE */}
      <section className="bg-dark-panel px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <Briefcase className="h-4 w-4" /> Career
          </p>
          <h2 className="ref-title-2">Clinical Experience</h2>
          <div className="space-y-4">
            {experience.map((x) => (
              <div
                key={x.role + x.period}
                className="rounded-2xl border border-dark-border bg-dark-bg p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{x.role}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {x.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-dark-text-secondary">{x.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <HeartPulse className="h-4 w-4" /> Focus Areas
          </p>
          <h2 className="ref-title-2">Clinical Specializations</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {specializations.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-dark-border bg-dark-panel p-6"
              >
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-text-secondary">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="bg-dark-panel px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            <Languages className="h-4 w-4" /> Communication
          </p>
          <h2 className="ref-title-2">Languages</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {languages.map((l) => (
              <div
                key={l.name}
                className="flex items-center justify-between rounded-2xl border border-dark-border bg-dark-bg p-5"
              >
                <p className="text-sm font-semibold text-white">{l.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {l.level}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
