'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, MotionValue, useMotionValueEvent } from 'framer-motion';
import { clamp, mapRange } from '@/lib/utils';

interface FrameSequenceCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  framePrefix?: string;
  framePad?: number;
  backgroundColor?: string;
  loadingTitle?: string;
  loadingSubtitle?: string;
  accentColor?: string;
  holdLastFrame?: number;
  displayScale?: number;
}

// Cap the device pixel ratio so portrait phones don't allocate a huge canvas
// while decoding the full frame set.
function getDPR(): number {
  return Math.min(window.devicePixelRatio || 1, 2);
}

// Start playing as soon as this many frames are ready so the animation begins
// almost instantly; the remaining frames stream in and paint as they land.
const STARTER_FRAMES = 8;

// Frames with index <= this get browser HIGH fetch priority so the sequence
// can begin as early as possible (later frames are marked LOW).
const HIGH_PRIORITY_FRAMES = 24;

export function FrameSequenceCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  framePrefix = '',
  framePad = 0,
  backgroundColor = '#FFFFFF',
  loadingTitle = 'LOADING',
  loadingSubtitle = 'PLEASE WAIT',
  accentColor = '#2e6f9e',
  holdLastFrame = 0.15,
  displayScale = 1,
}: FrameSequenceCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedCountRef = useRef(0);
  const readyRef = useRef(false);
  const currentFrameRef = useRef(0);
  const canvasSizeRef = useRef({ width: 0, height: 0 });
  const drawFrameRef = useRef<(frameIndex: number) => void>(() => {});
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width: cssWidth, height: cssHeight } = canvasSizeRef.current;
      if (cssWidth === 0 || cssHeight === 0) return;

      const dpr = getDPR();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      const img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cssWidth / cssHeight;
      const isPortrait = cssHeight > cssWidth;

      let drawWidth: number;
      let drawHeight: number;
      let drawX: number;
      let drawY: number;

      if (isPortrait) {
        // Portrait cover: fill the full screen height, crop the sides so the
        // animation fills the viewport vertically like the desktop background.
        // displayScale then shrinks the drawn image (centered) so it renders at
        // e.g. 80% of the full-screen size on mobile.
        const coverScale = Math.max(cssHeight / img.naturalHeight, cssWidth / img.naturalWidth);
        drawWidth = img.naturalWidth * coverScale * displayScale;
        drawHeight = img.naturalHeight * coverScale * displayScale;
        drawX = (cssWidth - drawWidth) / 2;
        drawY = (cssHeight - drawHeight) / 2;
      } else if (imgAspect > canvasAspect) {
        // Landscape cover: fill height, crop the sides.
        drawHeight = cssHeight;
        drawWidth = cssHeight * imgAspect;
        drawX = (cssWidth - drawWidth) / 2;
        drawY = 0;
      } else {
        // Landscape contain: fill width, letterbox top/bottom.
        drawWidth = cssWidth;
        drawHeight = cssWidth / imgAspect;
        drawX = 0;
        drawY = (cssHeight - drawHeight) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    },
    [backgroundColor, displayScale]
  );

  // Keep the ref in sync so image-onload handlers can repaint without a stale
  // reference to the memoised drawFrame.
  useEffect(() => {
    drawFrameRef.current = drawFrame;
  });

  const loadImages = useCallback(() => {
    const promises: Promise<void>[] = [];
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.fetchPriority = i <= HIGH_PRIORITY_FRAMES ? 'high' : 'low';
      img.src = encodeURI(
        `${imageFolderPath}/${framePrefix}${String(i).padStart(framePad, '0')}.jpg`
      );
      imgs.push(img);

      const promise = new Promise<void>((resolve) => {
        const handle = () => {
          loadedCountRef.current += 1;
          const progress = loadedCountRef.current / totalFrames;
          setLoadProgress(progress);

          if (!readyRef.current && loadedCountRef.current >= STARTER_FRAMES) {
            readyRef.current = true;
            setIsLoading(false);
          } else if (readyRef.current) {
            // A frame landed while already playing — repaint the frame on screen
            // so it pops in the moment the image finishes decoding.
            drawFrameRef.current(currentFrameRef.current);
          }
          resolve();
        };
        img.onload = handle;
        img.onerror = handle;
      });
      promises.push(promise);
    }

    imagesRef.current = imgs;
    // All frames loaded — ensure loading state clears regardless of the
    // STARTER_FRAMES gate (e.g. for a very small frame count).
    Promise.all(promises).then(() => {
      setIsLoading(false);
    });
  }, [totalFrames, imageFolderPath, framePrefix, framePad]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let lastW = 0;
    let lastH = 0;

    const updateSize = () => {
      const rect = wrapper.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);

      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      canvasSizeRef.current = { width: w, height: h };

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = getDPR();
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      if (currentFrameRef.current >= 0) {
        drawFrame(currentFrameRef.current);
      }
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [isLoading, drawFrame]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = clamp(latest, 0, 1);
    const lastFrameIndex = totalFrames - 1;
    const hold = clamp(holdLastFrame, 0, 0.9);

    let frameIndex: number;
    if (clamped >= 1 - hold) {
      frameIndex = lastFrameIndex;
    } else {
      frameIndex = Math.floor(mapRange(clamped, 0, Math.max(1 - hold, 0.0001), 0, lastFrameIndex));
    }

    const clampedFrame = clamp(frameIndex, 0, lastFrameIndex);

    if (clampedFrame !== currentFrameRef.current) {
      currentFrameRef.current = clampedFrame;
      if (!isLoading) {
        drawFrame(clampedFrame);
      }
    }
  });

  useEffect(() => {
    if (!isLoading) {
      drawFrame(currentFrameRef.current);
    }
  }, [isLoading, drawFrame]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 z-0 h-full w-full">
      {isLoading ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ backgroundColor }}
        >
          <div className="text-center">
            <p className="mb-2 text-4xl font-bold tracking-tight text-white md:text-6xl">
              {loadingTitle}
            </p>
            <p className="text-dark-text-secondary mb-8 text-sm tracking-widest uppercase md:text-base">
              {loadingSubtitle}
            </p>
            <div
              className="relative h-[1px] w-64 overflow-hidden"
              style={{ backgroundColor: '#1a1a1a' }}
            >
              <motion.div
                className="absolute top-0 left-0 h-full"
                style={{ backgroundColor: accentColor }}
                initial={{ width: 0 }}
                animate={{ width: `${loadProgress * 100}%` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="text-dark-text-secondary mt-4 text-xs tracking-wider uppercase">
              {Math.round(loadProgress * 100)}%
            </p>
          </div>
        </div>
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      )}
    </div>
  );
}
