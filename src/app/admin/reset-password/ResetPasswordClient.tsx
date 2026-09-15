'use client';
import { IMAGES } from '@/lib/imagekit';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, AlertTriangle, CheckCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { siteData } from '@/data/siteData';

export function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const code = searchParams.get('code') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!code) {
      setError('Invalid or missing reset code');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, password }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error || 'Failed to reset password');
        return;
      }
      setSuccess(true);
      setTimeout(() => router.push('/admin/login'), 3000);
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  if (!code) {
    return (
      <div className="bg-dark-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        <div className="border-dark-border bg-dark-panel w-full max-w-md rounded-2xl border p-8 text-center">
          <AlertTriangle className="text-nanobot-warning mx-auto mb-4 h-12 w-12" />
          <h1 className="text-h1 font-display mb-2 font-bold text-white">Invalid Reset Link</h1>
          <p className="text-body text-dark-text-secondary mb-6">
            This password reset link is invalid or has expired.
          </p>
          <Link href="/admin/forgot-password" className="text-accent text-body-sm hover:underline">
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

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
          <h1 className="text-h1 font-display mb-2 font-bold text-white">Reset Password</h1>
          <p className="text-body text-dark-text-secondary">Enter your new password below</p>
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
                  Password has been reset successfully. Redirecting to sign in...
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <Input
                label="New Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                iconLeft={<Lock className="h-5 w-5" aria-hidden="true" />}
                iconRight={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-dark-text-secondary pointer-events-auto cursor-pointer transition-colors hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
                disabled={isLoading}
              />

              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                iconLeft={<Lock className="h-5 w-5" aria-hidden="true" />}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
                disabled={isLoading}
              />

              <Button type="submit" className="w-full" size="lg" loading={isLoading}>
                {isLoading && <Loader2 className="h-5 w-5" aria-hidden="true" />}
                Reset Password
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
