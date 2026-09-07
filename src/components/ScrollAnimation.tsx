'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { FrameSequenceCanvas } from './FrameSequenceCanvas';

export interface ScrollAnimationProps {
  totalFrames: number;
  imageFolderPath: string;
  accentColor?: string;
  backgroundColor?: string;
  scrollHeight?: string;
  gradientOverlay?: boolean;
  gradientColors?: [string, string, string];
  loadingTitle?: string;
  loadingSubtitle?: string;
  holdLastFrame?: number;
  children?: React.ReactNode;
}

export function ScrollAnimation({
  totalFrames,
  imageFolderPath,
  accentColor = '#2e6f9e',
  backgroundColor = '#FFFFFF',
  scrollHeight = '300vh',
  gradientOverlay = true,
  gradientColors = ['rgba(255,255,255,0.45)', 'transparent', 'rgba(255,255,255,0.75)'],
  loadingTitle = 'LOADING',
  loadingSubtitle = 'PLEASE WAIT',
  holdLastFrame = 0.15,
  children,
}: ScrollAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Default scroll distance is shorter on small screens so the sequence stays
  // tightly scrollable on phones/tablets; a custom scrollHeight still wins.
  const isDefaultHeight = scrollHeight === '300vh';

  return (
    <>
      <section
        ref={containerRef}
        className={isDefaultHeight ? 'relative h-[220vh] md:h-[260vh] lg:h-[300vh]' : 'relative'}
        style={isDefaultHeight ? undefined : { height: scrollHeight, position: 'relative' }}
        aria-label="Scroll animation experience"
      >
        <div
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ willChange: 'transform' }}
        >
          <FrameSequenceCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={totalFrames}
            imageFolderPath={imageFolderPath}
            backgroundColor={backgroundColor}
            loadingTitle={loadingTitle}
            loadingSubtitle={loadingSubtitle}
            accentColor={accentColor}
            holdLastFrame={holdLastFrame}
          />

          {gradientOverlay && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                zIndex: 5,
                background: `linear-gradient(to bottom, ${gradientColors[0]} 0%, ${gradientColors[1]} 15%, ${gradientColors[1]} 80%, ${gradientColors[2]} 100%)`,
              }}
              aria-hidden="true"
            />
          )}
        </div>
      </section>

      {children && (
        <div
          style={{
            position: 'relative',
            zIndex: 20,
            backgroundColor,
          }}
        >
          {children}
        </div>
      )}
    </>
  );
}
