import { Metadata } from 'next';
import { AdminSEOClient } from './AdminSEOClient';

export const metadata: Metadata = {
  title: 'SEO & Settings | Admin',
  robots: 'noindex',
};

export default function AdminSEOPage() {
  return <AdminSEOClient />;
}
