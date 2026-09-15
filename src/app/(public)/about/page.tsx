import { IMAGES } from '@/lib/imagekit';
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
import { getDoctorProfile, getSEOMetadata, getSiteWideSettings } from '@/lib/supabase/queries';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const seo = await getSEOMetadata('/about').catch(() => null);

  const title = seo?.meta_title || 'About Dr. Saurabh Biswas';
  const description =
    seo?.meta_description ||
    'Portfolio and credentials of Dr. Saurabh Biswas, Consultant Interventional Cardiologist — education, experience, skills, and clinical specializations.';
  const canonical = seo?.canonical_url || '/about';
  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const defaultOgImage = settings?.default_og_image || IMAGES.landing;

  return {
    title,
    description,
    keywords: (seo?.keywords || []).filter(Boolean),
    alternates: { canonical: `${siteUrl}${canonical}` },
    robots: seo ? { index: seo.is_indexable, follow: seo.is_indexable } : undefined,
    openGraph: {
      url: `${siteUrl}${canonical}`,
      title: ogTitle,
      description: ogDescription,
      images: seo?.og_image ? [seo.og_image] : [defaultOgImage],
    },
  };
}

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
  const specializations = p.specializations?.length ? p.specializations : specializations_fallback;
  const skills = p.skills?.length ? p.skills : skills_fallback;
  const languages = p.languages?.length ? p.languages : languages_fallback;

  return (
    <div className="bg-dark-bg text-white">
      {/* HERO / PROFILE HEADER */}
      <section className="bg-dark-bg px-6 pt-24 pb-16 md:px-12 md:pt-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-accent mb-4 font-mono text-[10px] tracking-[0.25em] uppercase">
            Doctor's Portfolio · About the Doctor
          </p>
          <div className="grid items-start gap-8 md:grid-cols-[240px_1fr] md:gap-12">
            <div>
              <div className="border-dark-border bg-dark-panel mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border">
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
              <p className="text-accent font-mono text-xs tracking-[0.2em] uppercase">
                {profile.title}
              </p>
              <p className="text-dark-text-secondary mt-4 max-w-2xl text-sm leading-relaxed">
                {profile.tagline}
              </p>
              <div className="text-dark-text-secondary mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                <span className="flex items-center gap-2">
                  <MapPin className="text-accent h-4 w-4" /> {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="text-accent h-4 w-4" /> {profile.email}
                </a>
                <span className="flex items-center gap-2">
                  <Phone className="text-accent h-4 w-4" /> {profile.phone}
                </span>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="border-dark-border mt-14 grid grid-cols-2 gap-4 border-t pt-8 md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="border-dark-border bg-dark-panel rounded-2xl border p-5"
              >
                <p className="font-display text-accent text-3xl font-extrabold">{s.value}</p>
                <p className="text-dark-text-secondary mt-1 text-[11px] tracking-wider uppercase">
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
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <Stethoscope className="h-4 w-4" /> Biography
          </p>
          <h2 className="ref-title-2">About The Doctor</h2>
          <p className="text-dark-text-secondary max-w-4xl text-sm leading-relaxed">
            {profile.bio}
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <GraduationCap className="h-4 w-4" /> Education & Training
          </p>
          <h2 className="ref-title-2">Education</h2>
          <div className="space-y-4">
            {education.map((e) => (
              <div
                key={e.degree}
                className="border-dark-border bg-dark-panel rounded-2xl border p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{e.degree}</h3>
                  <span className="text-accent font-mono text-[10px] tracking-wider uppercase">
                    {e.period}
                  </span>
                </div>
                <p className="text-accent mt-1 text-sm">{e.school}</p>
                <p className="text-dark-text-secondary mt-2 text-sm leading-relaxed">{e.detail}</p>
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
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <BadgeCheck className="h-4 w-4" /> Credentials
          </p>
          <h2 className="ref-title-2">Qualifications & Certifications</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {qualifications.map((q) => (
              <div
                key={q}
                className="border-dark-border bg-dark-bg flex items-center gap-3 rounded-2xl border p-5"
              >
                <Award className="text-accent h-5 w-5 shrink-0" />
                <p className="text-sm text-white/85">{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <Wrench className="h-4 w-4" /> Clinical & Professional
          </p>
          <h2 className="ref-title-2">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="border-dark-border bg-dark-panel rounded-full border px-4 py-2 text-sm text-white/80"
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
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <Briefcase className="h-4 w-4" /> Career
          </p>
          <h2 className="ref-title-2">Clinical Experience</h2>
          <div className="space-y-4">
            {experience.map((x) => (
              <div
                key={x.role + x.period}
                className="border-dark-border bg-dark-bg rounded-2xl border p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{x.role}</h3>
                  <span className="text-accent font-mono text-[10px] tracking-wider uppercase">
                    {x.period}
                  </span>
                </div>
                <p className="text-dark-text-secondary mt-1 text-sm">{x.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section className="bg-dark-bg px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <HeartPulse className="h-4 w-4" /> Focus Areas
          </p>
          <h2 className="ref-title-2">Clinical Specializations</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {specializations.map((s) => (
              <div
                key={s.title}
                className="border-dark-border bg-dark-panel rounded-2xl border p-6"
              >
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="text-dark-text-secondary mt-2 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="bg-dark-panel px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-accent mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <Languages className="h-4 w-4" /> Communication
          </p>
          <h2 className="ref-title-2">Languages</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {languages.map((l) => (
              <div
                key={l.name}
                className="border-dark-border bg-dark-bg flex items-center justify-between rounded-2xl border p-5"
              >
                <p className="text-sm font-semibold text-white">{l.name}</p>
                <p className="text-accent font-mono text-[10px] tracking-wider uppercase">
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
