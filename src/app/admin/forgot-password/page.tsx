import { Metadata } from 'next';
import { ForgotPasswordClient } from './ForgotPasswordClient';

export const metadata: Metadata = {
  title: 'Forgot Password | Nanobot Medical Admin',
  robots: 'noindex',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
