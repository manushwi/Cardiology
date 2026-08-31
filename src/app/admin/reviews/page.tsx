import { Metadata } from 'next';
import { AdminReviewsClient } from './AdminReviewsClient';

export const metadata: Metadata = {
  title: 'Reviews | Admin',
  robots: 'noindex',
};

export default function AdminReviewsPage() {
  return <AdminReviewsClient />;
}
