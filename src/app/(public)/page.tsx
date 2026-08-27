export const dynamic = 'force-dynamic';

import { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
  description: 'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
  openGraph: {
    title: 'Dr. Saurabh Biswas | Specialist Cardiologist & Consultant Physician',
    description: 'Private medical practice of Dr. Saurabh Biswas, specializing in clinical and interventional cardiology, heart failure care, pacing, and advanced diagnostics.',
    images: ['/assets/og-default.webp'],
  },
};

export default function HomePage() {
  return <HomeClient />;
}