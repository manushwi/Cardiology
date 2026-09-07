'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, MotionValue, useMotionValueEvent } from 'framer-motion';
import { clamp, mapRange } from '@/lib/utils';

interface FrameSequenceCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  backgroundColor?: string;
  loadingTitle?: string;
  loadingSubtitle?: string;
  accentColor?: string;
  holdLastFrame?: number;
}

// Cap the device pixel ratio so portrait phones don't allocate a huge canvas
// while decoding 147 full-resolution frames.
function getDPR(): number {
  return Math.min(window.devicePixelRatio || 1, 2);
}

export function FrameSequenceCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  backgroundColor = '#FFFFFF',
  loadingTitle = 'LOADING',
  loadingSubtitle = 'PLEASE WAIT',
  accentColor = '#2e6f9e',
  holdLastFrame = 0.15,
}: FrameSequenceCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedCountRef = useRef(0);
  const currentFrameRef = useRef(0);
  const canvasSizeRef = useRef({ width: 0, height: 0 });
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
        // On portrait screens (phones/tablets) fit the FULL frame (contain) so
        // the heart is never cropped. The frame's own background fills the
        // letterboxed area, matching the section's background color.
        drawWidth = cssWidth;
        drawHeight = cssWidth / imgAspect;
        drawX = 0;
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
    [backgroundColor]
  );

  const loadImages = useCallback(() => {
    const promises: Promise<void>[] = [];
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = `${imageFolderPath}/${i}.jpg`;
      imgs.push(img);

      const promise = new Promise<void>((resolve) => {
        img.onload = () => {
          loadedCountRef.current += 1;
          setLoadProgress(loadedCountRef.current / totalFrames);
          resolve();
        };
        img.onerror = () => {
          loadedCountRef.current += 1;
          setLoadProgress(loadedCountRef.current / totalFrames);
          resolve();
        };
      });
      promises.push(promise);
    }

    imagesRef.current = imgs;
    Promise.all(promises).then(() => {
      setIsLoading(false);
    });
  }, [totalFrames, imageFolderPath]);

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
            <p
              className="mb-2 text-4xl font-bold tracking-tight md:text-6xl"
              style={{ color: '#111111' }}
            >
              {loadingTitle}
            </p>
            <p
              className="mb-8 text-sm tracking-widest uppercase md:text-base"
              style={{ color: '#666666' }}
            >
              {loadingSubtitle}
            </p>
            <div
              className="relative h-[1px] w-64 overflow-hidden"
              style={{ backgroundColor: '#E0E0E0' }}
            >
              <motion.div
                className="absolute top-0 left-0 h-full"
                style={{ backgroundColor: accentColor }}
                initial={{ width: 0 }}
                animate={{ width: `${loadProgress * 100}%` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="mt-4 text-xs tracking-wider uppercase" style={{ color: '#666666' }}>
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
