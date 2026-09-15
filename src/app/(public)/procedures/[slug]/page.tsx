import { IMAGES } from '@/lib/imagekit';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import type { Metadata } from 'next';
import { procedures, getProcedureBySlug } from '@/data/procedures';
import { getSEOMetadata, getSiteWideSettings } from '@/lib/supabase/queries';
import { ProcedureImage } from '@/components/ui/ProcedureImage';
import { ProcedureCTA } from '@/components/ui/ProcedureCTA';

interface ProcedurePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return procedures.map((procedure) => ({ slug: procedure.slug }));
}

export async function generateMetadata({ params }: ProcedurePageProps): Promise<Metadata> {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) return {};

  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const pagePath = `/procedures/${slug}`;
  const seo = await getSEOMetadata(pagePath).catch(() => null);

  const title = seo?.meta_title || `${procedure.title} | Dr. Saurabh Biswas`;
  const description = seo?.meta_description || procedure.summary;
  const canonical = seo?.canonical_url || pagePath;
  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const defaultOgImage = settings?.default_og_image || IMAGES.landing;
  const ogImage = seo?.og_image
    ? seo.og_image
    : String(procedure.image).includes('.gif')
      ? defaultOgImage
      : procedure.image;

  return {
    title,
    description,
    keywords: (seo?.keywords || []).filter(Boolean),
    alternates: { canonical: `${siteUrl}${canonical}` },
    robots: seo ? { index: seo.is_indexable, follow: seo.is_indexable } : undefined,
    openGraph: {
      type: 'article',
      url: `${siteUrl}${pagePath}`,
      title: ogTitle,
      description: ogDescription,
      images: [{ url: ogImage, alt: procedure.alt }],
    },
  };
}

export default async function ProcedurePage({ params }: ProcedurePageProps) {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);

  if (!procedure) notFound();

  const seo = await getSEOMetadata(`/procedures/${slug}`).catch(() => null);
  const structuredData =
    seo?.structured_data && typeof seo.structured_data === 'object'
      ? JSON.stringify(seo.structured_data)
      : null;

  return (
    <>
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      )}
      <article className="bg-dark-bg px-6 pt-28 pb-24 text-white md:px-12 md:pt-36">
        <div className="mx-auto max-w-[1100px]">
          <Link
            href="/#advanced-cardiac-title"
            className="text-dark-text-secondary hover:text-accent focus-visible:ring-accent inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest uppercase transition-colors focus-visible:ring-2"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to treatments
          </Link>

          <header className="mt-10 max-w-3xl">
            <span className="text-accent font-mono text-[10px] font-bold tracking-[0.3em] uppercase">
              {procedure.eyebrow}
            </span>
            <h1 className="font-display mt-4 text-3xl leading-tight font-extrabold tracking-tight md:text-5xl">
              {procedure.title}
            </h1>
            <p className="text-dark-text-secondary mt-4 text-lg leading-relaxed font-light">
              {procedure.tagline}
            </p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-12">
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="font-display border-dark-border text-xl font-bold tracking-tight uppercase"
                >
                  Overview
                </h2>
                <p className="text-dark-text-secondary mt-4 text-sm leading-relaxed font-light md:text-base">
                  {procedure.overview}
                </p>
              </section>

              <section aria-labelledby="details-heading">
                <h2
                  id="details-heading"
                  className="font-display text-xl font-bold tracking-tight uppercase"
                >
                  Procedure Details
                </h2>
                <ul className="mt-4 space-y-3">
                  {procedure.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-dark-text-secondary flex items-start gap-3 text-sm leading-relaxed font-light"
                    >
                      <Check className="text-accent mt-1 h-4 w-4 shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-8">
              <ProcedureImage
                src={procedure.image}
                alt={procedure.alt}
                label={procedure.title}
                className="border-dark-border aspect-[16/11] rounded-2xl border shadow-2xl"
              />

              <section
                aria-labelledby="benefits-heading"
                className="border-dark-border bg-dark-panel rounded-2xl border p-6"
              >
                <h2
                  id="benefits-heading"
                  className="font-display text-lg font-bold tracking-tight uppercase"
                >
                  Key Benefits
                </h2>
                <ul className="mt-4 space-y-3">
                  {procedure.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="text-dark-text-secondary flex items-start gap-3 text-sm leading-relaxed font-light"
                    >
                      <Check className="text-accent mt-1 h-4 w-4 shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>

          <section
            aria-labelledby="recommended-heading"
            className="border-dark-border bg-dark-panel mt-14 rounded-2xl border p-6 md:p-8"
          >
            <h2
              id="recommended-heading"
              className="font-display text-lg font-bold tracking-tight uppercase"
            >
              Who It Is Recommended For
            </h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {procedure.recommendedFor.map((item) => (
                <li
                  key={item}
                  className="border-accent/25 bg-dark-bg text-dark-text-secondary rounded-full border px-4 py-2 text-xs font-light"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <ProcedureCTA title={procedure.title} />
    </>
  );
}
