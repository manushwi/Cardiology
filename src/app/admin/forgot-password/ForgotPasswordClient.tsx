'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Stethoscope, Mail, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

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
    <div className="bg-nanobot-black relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div
        className="bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#00D4FF1A,transparent),radial-gradient(ellipse_60%_40%_at_80%_100%,#00D4FF0D,transparent)] absolute inset-0"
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
            className="mb-8 flex items-center justify-center gap-2"
            aria-label="Nanobot Medical Home"
          >
            <Stethoscope className="text-nanobot-electric-blue h-10 w-10" aria-hidden="true" />
            <span className="font-display text-2xl font-bold text-nanobot-text-primary">
              Nanobot Medical
            </span>
          </Link>
          <h1 className="font-display text-h1 mb-2 font-bold text-nanobot-text-primary">
            Forgot Password
          </h1>
          <p className="text-body text-nanobot-text-secondary">
            Enter your email to receive a password reset link
          </p>
        </div>

        <div className="card p-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-nanobot-error mb-6 flex items-start gap-3 rounded-lg border border-nanobot-error/30 bg-nanobot-error/10 p-4"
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
              <Link
                href="/admin/login"
                className="text-body-sm text-nanobot-electric-blue hover:underline"
              >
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
                  className="text-body-sm text-nanobot-text-secondary hover:text-nanobot-text-primary"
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
