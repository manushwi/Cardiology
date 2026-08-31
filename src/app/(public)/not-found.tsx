import Link from 'next/link';
import { ArrowLeft, Stethoscope } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-dark-bg relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 text-white">
      <div className="bg-accent-red/[0.06] pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-2xl space-y-10 text-center">
        <div className="space-y-4">
          <span className="text-accent-red block font-mono text-[9px] font-bold tracking-[0.3em] uppercase">
            404 / PAGE NOT FOUND
          </span>
          <h1 className="font-display text-[clamp(4rem,12vw,10rem)] leading-none font-extrabold tracking-tight uppercase">
            Page Not
            <span className="text-accent-red block">Found</span>
          </h1>
          <p className="text-dark-text-secondary mx-auto max-w-md text-base leading-relaxed font-light md:text-lg">
            The page you are looking for doesn&apos;t exist or may have been moved. Let&apos;s get
            you back to your heart care.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="bg-accent-red hover:bg-accent-red-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 font-mono text-[10px] font-bold tracking-[0.25em] text-white uppercase transition-all duration-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <Link
            href="/?book=1#contact"
            className="border-dark-border text-dark-text-secondary hover:border-dark-text-secondary/40 inline-flex items-center gap-2 rounded-full border px-8 py-3.5 font-mono text-[10px] font-bold tracking-[0.25em] uppercase transition-all duration-200 hover:text-white"
          >
            <Stethoscope className="h-3.5 w-3.5" />
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
