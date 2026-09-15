'use client';
import { IMAGES } from '@/lib/imagekit';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { siteData } from '@/data/siteData';

export function ForgotPasswordClient() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error || 'Failed to send reset email');
        return;
      }
      setSuccess(true);
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-dark-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(46,111,158,0.18), transparent), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(46,111,158,0.08), transparent)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-10 text-center">
          <Link
            href="/"
            className="hover:text-accent mb-8 flex items-center justify-center gap-2 transition-colors"
            aria-label="Go to the cardiology website"
          >
            <Image
              src={IMAGES.logo}
              alt="Dr. Saurabh Biswas"
              width={366}
              height={200}
              className="h-12 w-auto rounded"
            />
            <span className="font-display text-xl font-bold tracking-wide text-white">
              {siteData.doctor.name.toUpperCase()}
            </span>
          </Link>
          <h1 className="text-h1 font-display mb-2 font-bold text-white">Forgot Password</h1>
          <p className="text-body text-dark-text-secondary">
            Enter your email to receive a password reset link
          </p>
        </div>

        <div className="border-dark-border bg-dark-panel rounded-2xl border p-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-nanobot-error border-nanobot-error/30 bg-nanobot-error/10 mb-6 flex items-start gap-3 rounded-lg border p-4"
              role="alert"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <p className="text-body-sm">{error}</p>
            </motion.div>
          )}

          {success ? (
            <div className="space-y-6 text-center">
              <div className="bg-nanobot-success/10 border-nanobot-success/30 text-nanobot-success flex items-start gap-3 rounded-lg border p-4">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <p className="text-body-sm">
                  If an account exists with <strong>{email}</strong>, a password reset link has been
                  sent. Check your inbox.
                </p>
              </div>
              <Link href="/admin/login" className="text-accent text-body-sm hover:underline">
                ← Back to sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <Input
                label="Email Address"
                type="email"
                placeholder="admin@nanobotmedical.com"
                iconLeft={<Mail className="h-5 w-5" aria-hidden="true" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                disabled={isLoading}
              />

              <Button type="submit" className="w-full" size="lg" loading={isLoading}>
                {isLoading && <Loader2 className="h-5 w-5" aria-hidden="true" />}
                Send Reset Link
              </Button>

              <div className="pt-2 text-center">
                <Link
                  href="/admin/login"
                  className="text-dark-text-secondary text-body-sm hover:text-white"
                >
                  ← Back to sign in
                </Link>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
