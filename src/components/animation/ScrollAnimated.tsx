'use client';

import React from 'react';
import { motion, type MotionProps } from 'framer-motion';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { fadeIn, slideUp, staggerContainer, staggerItem, revealText } from '@/lib/animations/variants';

// Type to omit Framer Motion conflicting event handlers
type OmitMotionConflicts<T> = Omit<T, 
  | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDragEnter' | 'onDragLeave' | 'onDragOver' | 'onDrop'
  | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'
  | 'onTransitionStart' | 'onTransitionEnd' | 'onTransitionCancel'
  | 'onBeforeUnload' | 'onLoad' | 'onError'
>;

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'fade' | 'slide-up' | 'slide-down' | 'scale' | 'text' | 'clip';
  delay?: number;
  duration?: number;
  stagger?: number;
  staggerChildren?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(
  ({ variant = 'slide-up', delay = 0, duration = 0.6, stagger = 0.08, staggerChildren = false, children, className, ...props }, ref) => {
    const variants = {
      fade: fadeIn,
      'slide-up': slideUp,
      'slide-down': { hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { duration, ease: [0.25, 0.46, 0.45, 0.94] } } },
      scale: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration, ease: [0.25, 0.46, 0.45, 0.94] } } },
      text: revealText,
      clip: { hidden: { clipPath: 'inset(100% 0 0 0)' }, visible: { clipPath: 'inset(0 0 0 0)', transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] } } },
    };

    const containerVariants = staggerChildren ? staggerContainer : variants[variant];
    const itemVariants = staggerChildren ? staggerItem : undefined;

    // Omit Framer Motion conflicting event handlers
    const { 
      onDrag, onDragStart, onDragEnd, onDragEnter, onDragLeave, onDragOver, onDrop,
      onAnimationStart, onAnimationEnd, onAnimationIteration,
      onTransitionStart, onTransitionEnd, onTransitionCancel,
      ...restProps 
    } = props;

    return (
      <motion.div
        ref={ref}
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        transition={{ delay }}
        {...restProps}
      >
        {staggerChildren && React.Children.toArray(children).map((child, index) =>
          React.isValidElement(child) ? React.cloneElement(child as React.ReactElement<any>, { variants: itemVariants, style: { ...child.props.style, display: 'block' } }) : child
        )}
        {!staggerChildren && children}
      </motion.div>
    );
  }
);

Reveal.displayName = 'Reveal';

interface RevealTextProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'div';
  delay?: number;
  staggerLines?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const RevealText = forwardRef<HTMLDivElement, RevealTextProps>(
  ({ as: Component = 'div', delay = 0, staggerLines = true, className, children, ...props }, ref) => {
    const textContent = typeof children === 'string' ? children : '';
    const lines = staggerLines && textContent ? textContent.split('\n').filter(Boolean) : [textContent];

    // Omit Framer Motion conflicting event handlers
    const { 
      onDrag, onDragStart, onDragEnd, onDragEnter, onDragLeave, onDragOver, onDrop,
      onAnimationStart, onAnimationEnd, onAnimationIteration,
      onTransitionStart, onTransitionEnd, onTransitionCancel,
      ...restProps 
    } = props;

    return (
      <motion.div
        ref={ref}
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={staggerContainer}
        transition={{ delay, staggerChildren: staggerLines ? 0.08 : 0 }}
        {...restProps}
      >
        {lines.map((line, i) => (
          <motion.span
            key={i}
            className="block"
            variants={revealText}
            style={{ display: 'block' }}
          >
            {line}
          </motion.span>
        ))}
        {!staggerLines && children}
      </motion.div>
    );
  }
);

RevealText.displayName = 'RevealText';

interface ParallaxProps extends HTMLAttributes<HTMLDivElement> {
  speed?: number;
  children: React.ReactNode;
  className?: string;
}

export function Parallax({ speed = 0.5, children, className, ...props }: ParallaxProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(element, {
        yPercent: -50 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return <div ref={ref} className={cn('overflow-hidden', className)} {...props}>{children}</div>;
}

interface PinSectionProps extends HTMLAttributes<HTMLDivElement> {
  end?: string;
  pinSpacing?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function PinSection({ end = '+=200%', pinSpacing = true, children, className, ...props }: PinSectionProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top top',
      end,
      pin: true,
      pinSpacing,
    });

    return () => st.kill();
  }, [end, pinSpacing]);

  return <div ref={ref} className={cn(className)} {...props}>{children}</div>;
}

interface CounterProps extends HTMLAttributes<HTMLSpanElement> {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function Counter({ target, duration = 2, prefix = '', suffix = '', decimals = 0, className, ...props }: CounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const obj = React.useRef({ value: 0 });

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(obj.current, {
        value: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          onUpdate: () => {
            if (element) {
              const formatted = obj.current.value.toFixed(decimals);
              element.textContent = `${prefix}${Number(formatted).toLocaleString()}${suffix}`;
            }
          },
        },
      });
    });

    return () => ctx.revert();
  }, [target, duration, prefix, suffix, decimals]);

  return <span ref={ref} className={cn('font-display font-bold tabular-nums', className)} {...props}>{prefix}0{suffix}</span>;
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);