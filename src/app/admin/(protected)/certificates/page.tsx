import { Metadata } from 'next';
import { AdminCertificatesClient } from './AdminCertificatesClient';

export const metadata: Metadata = {
  title: 'Certificates & Awards | Admin',
  robots: 'noindex',
};

export default function AdminCertificatesPage() {
  return <AdminCertificatesClient />;
}