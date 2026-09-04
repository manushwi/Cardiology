import { Metadata } from 'next';
import { AdminAvailabilityClient } from './AdminAvailabilityClient';

export const metadata: Metadata = {
  title: 'Availability | Admin',
  robots: 'noindex',
};

export default function AdminAvailabilityPage() {
  return <AdminAvailabilityClient />;
}
