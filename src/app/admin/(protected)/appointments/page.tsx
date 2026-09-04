import { Metadata } from 'next';
import { AdminAppointmentsClient } from './AdminAppointmentsClient';

export const metadata: Metadata = {
  title: 'Appointments | Admin',
  robots: 'noindex',
};

export default function AdminAppointmentsPage() {
  return <AdminAppointmentsClient />;
}
