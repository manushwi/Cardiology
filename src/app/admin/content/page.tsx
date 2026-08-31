import { Metadata } from 'next';
import { AdminContentClient } from './AdminContentClient';

export const metadata: Metadata = {
  title: 'Content | Admin',
  robots: 'noindex',
};

export default function AdminContentPage() {
  return <AdminContentClient />;
}
