'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/**
 * Animates a number from 0 to `end` once the element scrolls into view, using
 * requestAnimationFrame with an easeOutCubic curve. Returns a ref to attach to
 * the element and the current display value.
 *
 * Respects `prefers-reduced-motion` by snapping straight to the final value.
 */
export function useCountUp(end: number, durationMs = 1600) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasRun = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reducedMotion) {
      setValue(end);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasRun.current) return;
        hasRun.current = true;

        let start: number | null = null;
        const step = (timestamp: number) => {
          if (start === null) start = timestamp;
          const progress = Math.min((timestamp - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          setValue(end * eased);
          if (progress < 1) requestAnimationFrame(step);
          else setValue(end);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, durationMs, reducedMotion]);

  return { ref, value };
}
