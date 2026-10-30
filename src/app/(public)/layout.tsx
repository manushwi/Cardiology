import { IMAGES } from '@/lib/imagekit';
import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { getSiteWideSettings } from '@/lib/supabase/queries';
import '@/styles/globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body-theme',
  display: 'swap',
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display-theme',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: true,
});

const DEFAULT_DESCRIPTION =
  'Private medical practice of Dr. Saurabh Biswas, Consultant Interventional Cardiologist. Specializing in coronary angioplasties, pacing, valvular care, and preventative diagnostics.';

// SEO metadata is stored in the DB (site_settings / seo_metadata) and edited
// from the admin panel — always regenerate per request so saved changes appear
// immediately instead of being baked in at build time.
export const dynamic = 'force-dynamic';

const DEFAULT_KEYWORDS = [
  'cardiologist kolkata',
  'Dr Saurabh Biswas',
  'angioplasty',
  'pacemaker implant',
  'heart doctor',
  'cardiac clinic salt lake',
  'cardiologist online booking',
];

export async function generateMetadata(): Promise<Metadata> {
  const envUrl = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://dr.saurabhbiswas.com';
  const settings = await getSiteWideSettings().catch(() => null);
  const baseUrl = settings?.site_url || envUrl;
  const siteName = settings?.site_name || 'Dr. Saurabh Biswas | Cardiology';
  const title =
    settings?.default_og_title ||
    'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician';
  const description = settings?.default_og_description || DEFAULT_DESCRIPTION;
  const keywords = settings?.default_keywords?.length
    ? settings.default_keywords
    : DEFAULT_KEYWORDS;
  const ogImage = settings?.default_og_image || IMAGES.landing;

  return {
    metadataBase: new URL(baseUrl),
    applicationName: siteName,
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },
    description,
    keywords,
    authors: [{ name: settings?.doctor_name || 'Dr. Saurabh Biswas' }],
    creator: settings?.doctor_name || 'Dr. Saurabh Biswas',
    publisher: settings?.doctor_name || 'Dr. Saurabh Biswas',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: '/',
      siteName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const fontClass = `${manrope.variable} ${playfair.variable} ${jetbrainsMono.variable}`;
  const siteWide = await getSiteWideSettings().catch(() => null);

  return (
    <html lang="en" className={fontClass}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg-warm text-text-dark min-h-screen antialiased">
        <PublicLayout siteWide={siteWide}>{children}</PublicLayout>
      </body>
    </html>
  );
}
