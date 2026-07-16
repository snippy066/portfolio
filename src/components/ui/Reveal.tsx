'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, viewportOnce } from '@/lib/animations';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  /** Delay in seconds before this element animates in. */
  delay?: number;
  as?: 'div' | 'li' | 'span' | 'section' | 'article';
}

/**
 * Scroll-triggered reveal wrapper. Animates once when it enters the viewport.
 * Framer Motion automatically honours `prefers-reduced-motion` for transform/
 * opacity transitions, so no extra guard is needed here.
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
