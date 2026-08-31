'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BookAppointmentRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/?book=1#contact');
  }, [router]);

  return (
    <div className="bg-bg-warm text-text-muted flex min-h-screen items-center justify-center p-6">
      <p className="animate-pulse font-mono text-xs tracking-widest uppercase">
        Redirecting to booking system...
      </p>
    </div>
  );
}
