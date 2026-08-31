export const dynamic = 'force-dynamic';

import { Metadata } from 'next';
import HomeClient from './HomeClient';
import { JsonLd } from '@/components/seo/JsonLd';
import Testimonials from '@/components/ui/Testimonials';

export const metadata: Metadata = {
  title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
  description:
    'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
    title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
    description:
      'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
    images: ['/assets/cardiac_tissue_bokeh.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <HomeClient>
        <Testimonials />
      </HomeClient>
    </>
  );
}
