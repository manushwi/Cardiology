'use client';
import { IMAGES } from '@/lib/imagekit';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail, AlertTriangle, Eye, EyeOff, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { siteData } from '@/data/siteData';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  remember: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/admin';
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: true },
  });

  const onSubmit = async (data: LoginFormData) => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Invalid credentials');
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-dark-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div
        className="bg-accent/[0.1] pointer-events-none absolute inset-0"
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
          <h1 className="text-h1 font-display mb-2 font-bold text-white">Admin Sign In</h1>
          <p className="text-body text-dark-text-secondary">Secure access to your dashboard</p>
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Input
              label="Email Address"
              type="email"
              placeholder="admin@nanobotmedical.com"
              iconLeft={<Mail className="h-5 w-5" aria-hidden="true" />}
              error={errors.email?.message}
              {...register('email')}
              autoComplete="email"
              disabled={isLoading}
            />

            <Input
              label="Password"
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
              error={errors.password?.message}
              {...register('password')}
              autoComplete="current-password"
              disabled={isLoading}
            />

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  className="border-dark-border bg-dark-bg text-accent focus:ring-accent h-4 w-4 rounded"
                  {...register('remember')}
                />
                <span className="text-body-sm text-dark-text-secondary">Remember me</span>
              </label>
              <Link
                href="/admin/forgot-password"
                className="text-body-sm hover:text-accent-hover text-accent hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={isLoading}>
              {isLoading && <Loader2 className="h-5 w-5" aria-hidden="true" />}
              Sign In
            </Button>
          </form>

          <div className="border-dark-border mt-8 pt-6 text-center">
            <p className="text-body-sm text-dark-text-secondary">
              <Link href="/" className="hover:text-accent text-accent hover:underline">
                ← Back to website
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
