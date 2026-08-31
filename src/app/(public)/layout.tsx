import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import { PublicLayout } from '@/components/layout/PublicLayout';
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

export const metadata: Metadata = {
  metadataBase: new URL(process.env['NEXT_PUBLIC_SITE_URL'] || 'http://localhost:3000'),
  applicationName: 'Dr. Saurabh Biswas Cardiology',
  title: {
    default: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
    template: '%s | Dr. Saurabh Biswas',
  },
  description:
    'Private medical practice of Dr. Saurabh Biswas, Consultant Interventional Cardiologist. Specializing in coronary angioplasties, pacing, valvular care, and preventative diagnostics.',
  keywords: [
    'cardiologist kolkata',
    'Dr Saurabh Biswas',
    'angioplasty',
    'pacemaker implant',
    'heart doctor',
    'cardiac clinic salt lake',
    'cardiologist online booking',
  ],
  authors: [{ name: 'Dr. Saurabh Biswas' }],
  creator: 'Dr. Saurabh Biswas',
  publisher: 'Dr. Saurabh Biswas',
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
    siteName: 'Dr. Saurabh Biswas Cardiology Clinic',
    title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
    description:
      'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, and advanced diagnostics.',
    images: [
      {
        url: '/assets/cardiac_tissue_bokeh.jpg',
        width: 1200,
        height: 630,
        alt: 'Dr. Saurabh Biswas Cardiology Clinic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
    description:
      'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology.',
    images: ['/assets/cardiac_tissue_bokeh.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontClass = `${manrope.variable} ${playfair.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="en" className={fontClass}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg-warm text-text-dark min-h-screen antialiased">
        <PublicLayout>{children}</PublicLayout>
      </body>
    </html>
  );
}
