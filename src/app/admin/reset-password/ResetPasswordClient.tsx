'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Stethoscope, Lock, AlertTriangle, CheckCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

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
      <div className="bg-nanobot-black relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        <div className="card w-full max-w-md p-8 text-center">
          <AlertTriangle className="text-nanobot-warning mx-auto mb-4 h-12 w-12" />
          <h1 className="font-display text-h1 text-nanobot-text-primary mb-2 font-bold">
            Invalid Reset Link
          </h1>
          <p className="text-body text-nanobot-text-secondary mb-6">
            This password reset link is invalid or has expired.
          </p>
          <Link
            href="/admin/forgot-password"
            className="text-body-sm text-nanobot-electric-blue hover:underline"
          >
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-nanobot-black relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#00D4FF1A,transparent),radial-gradient(ellipse_60%_40%_at_80%_100%,#00D4FF0D,transparent)]"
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
            <span className="font-display text-nanobot-text-primary text-2xl font-bold">
              Nanobot Medical
            </span>
          </Link>
          <h1 className="font-display text-h1 text-nanobot-text-primary mb-2 font-bold">
            Reset Password
          </h1>
          <p className="text-body text-nanobot-text-secondary">Enter your new password below</p>
        </div>

        <div className="card p-8">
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
              <div className="relative">
                <Input
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  iconLeft={<Lock className="h-5 w-5" aria-hidden="true" />}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-nanobot-text-muted hover:text-nanobot-text-primary absolute top-[38px] right-3 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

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
