'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Stethoscope, Lock, Mail, AlertTriangle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';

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
    <div className="min-h-screen flex items-center justify-center px-4 bg-nanobot-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#00D4FF1A,transparent),radial-gradient(ellipse_60%_40%_at_80%_100%,#00D4FF0D,transparent)]" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="flex items-center justify-center gap-2 mb-8" aria-label="Nanobot Medical Home">
            <Stethoscope className="w-10 h-10 text-nanobot-electric-blue" aria-hidden="true" />
            <span className="font-display text-2xl font-bold text-nanobot-text-primary">Nanobot Medical</span>
          </Link>
          <h1 className="text-h1 font-display font-bold text-nanobot-text-primary mb-2">Admin Sign In</h1>
          <p className="text-body text-nanobot-text-secondary">Secure access to your dashboard</p>
        </div>

        <div className="card p-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-nanobot-error/10 border border-nanobot-error/30 rounded-lg flex items-start gap-3 text-nanobot-error"
              role="alert"
            >
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-body-sm">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Input
              label="Email Address"
              type="email"
              placeholder="admin@nanobotmedical.com"
              iconLeft={<Mail className="w-5 h-5" aria-hidden="true" />}
              error={errors.email?.message}
              {...register('email')}
              autoComplete="email"
              disabled={isLoading}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                iconLeft={<Lock className="w-5 h-5" aria-hidden="true" />}
                error={errors.password?.message}
                {...register('password')}
                autoComplete="current-password"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-nanobot-text-muted hover:text-nanobot-text-primary transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-nanobot-border bg-nanobot-surface text-nanobot-electric-blue focus:ring-nanobot-electric-blue"
                  {...register('remember')}
                />
                <span className="text-body-sm text-nanobot-text-secondary">Remember me</span>
              </label>
              <Link href="/admin/forgot-password" className="text-body-sm text-nanobot-electric-blue hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={isLoading}>
              {isLoading && <Loader2 className="w-5 h-5" aria-hidden="true" />}
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-nanobot-border text-center">
            <p className="text-body-sm text-nanobot-text-muted">
              <Link href="/" className="text-nanobot-electric-blue hover:underline">← Back to website</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}