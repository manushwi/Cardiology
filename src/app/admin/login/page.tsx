import { Suspense } from 'react';
import { Metadata } from 'next';
import AdminLoginPage from './LoginClient';

export const metadata: Metadata = {
  title: 'Admin Login | Dr. Saurabh Biswas',
  robots: 'noindex',
};

export default function AdminLoginRoute() {
  return (
    <Suspense fallback={null}>
      <AdminLoginPage />
    </Suspense>
  );
}
