import { Metadata } from 'next';
import { AdminGalleryClient } from './AdminGalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | Dr. Saurabh Biswas Admin',
  robots: 'noindex',
};

export default function AdminGalleryPage() {
  return <AdminGalleryClient />;
}
