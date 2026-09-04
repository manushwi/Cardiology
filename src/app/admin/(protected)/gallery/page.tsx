import { Metadata } from 'next';
import { AdminGalleryClient } from './AdminGalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | Nanobot Medical Admin',
  robots: 'noindex',
};

export default function AdminGalleryPage() {
  return <AdminGalleryClient />;
}
