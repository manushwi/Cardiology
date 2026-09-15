import { Metadata } from 'next';
import { ForgotPasswordClient } from './ForgotPasswordClient';

export const metadata: Metadata = {
  title: 'Forgot Password | Dr. Saurabh Biswas Admin',
  robots: 'noindex',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
