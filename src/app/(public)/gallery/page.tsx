import type { Metadata } from 'next';
import { getGalleryImages } from '@/lib/supabase/queries';
import { GalleryPageClient } from './GalleryPageClient';

export const metadata: Metadata = {
  title: 'Gallery | Dr. Saurabh Biswas',
  description:
    'Explore our medical gallery — a visual showcase of Dr. Saurabh Biswas Cardiology practice, procedures, clinic and more.',
  alternates: { canonical: '/gallery' },
  openGraph: {
    url: '/gallery',
    title: 'Gallery | Dr. Saurabh Biswas',
    description:
      'Explore our medical gallery — a visual showcase of Dr. Saurabh Biswas Cardiology practice, procedures, clinic and more.',
  },
};

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const images = await getGalleryImages(true);
  return <GalleryPageClient images={images} />;
}
