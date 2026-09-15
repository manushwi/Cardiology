'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { FrameSequenceCanvas } from './FrameSequenceCanvas';

export interface ScrollAnimationProps {
  totalFrames: number;
  imageFolderPath: string;
  mobileImageFolderPath?: string;
  mobileTotalFrames?: number;
  framePrefix?: string;
  framePad?: number;
  mobileFramePrefix?: string;
  mobileFramePad?: number;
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

const MOBILE_QUERY = '(max-width: 767px)';

export function ScrollAnimation({
  totalFrames,
  imageFolderPath,
  mobileImageFolderPath,
  mobileTotalFrames,
  framePrefix = '',
  framePad = 0,
  mobileFramePrefix,
  mobileFramePad,
  accentColor = '#2e6f9e',
  backgroundColor = '#08090D',
  scrollHeight = '300vh',
  gradientOverlay = true,
  gradientColors = ['rgba(8,9,13,0.55)', 'transparent', 'rgba(8,9,13,0.8)'],
  loadingTitle = 'LOADING',
  loadingSubtitle = 'PLEASE WAIT',
  holdLastFrame = 0.15,
  children,
}: ScrollAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const activeFolder = isMobile && mobileImageFolderPath ? mobileImageFolderPath : imageFolderPath;
  const activeFrames = isMobile && mobileTotalFrames ? mobileTotalFrames : totalFrames;
  const activePrefix =
    isMobile && mobileFramePrefix !== undefined ? mobileFramePrefix : framePrefix;
  const activePad = isMobile && mobileFramePad !== undefined ? mobileFramePad : framePad;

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
            totalFrames={activeFrames}
            imageFolderPath={activeFolder}
            framePrefix={activePrefix}
            framePad={activePad}
            backgroundColor={backgroundColor}
            loadingTitle={loadingTitle}
            loadingSubtitle={loadingSubtitle}
            accentColor={accentColor}
            holdLastFrame={holdLastFrame}
            displayScale={isMobile ? 0.8 : 1}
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
