import type { Metadata } from 'next';
import { AdminMediaLinksClient } from './AdminMediaLinksClient';

export const metadata: Metadata = {
  title: 'Media Links | Admin',
  robots: 'noindex',
};

export default function AdminMediaLinksPage() {
  return <AdminMediaLinksClient />;
}
