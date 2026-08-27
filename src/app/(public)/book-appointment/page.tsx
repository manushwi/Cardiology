'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BookAppointmentRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/#appointment');
  }, [router]);

  return (
    <div className="min-h-screen bg-bg-warm flex items-center justify-center p-6 text-text-muted">
      <p className="font-mono text-xs uppercase tracking-widest animate-pulse">
        Redirecting to booking system...
      </p>
    </div>
  );
}
