import type { Variants } from 'framer-motion';

/**
 * Shared Framer Motion variants. Centralizing them keeps motion consistent
 * across the site and makes the "motion philosophy" (fast, eased, subtle)
 * enforceable in one place. All are safe under `prefers-reduced-motion` because
 * the `Reveal` primitive short-circuits animation when it is set.
 */

const EASE = [0.22, 1, 0.36, 1] as const; // easeOutExpo-ish — crisp, premium

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: EASE },
  },
};

/**
 * Parent container that staggers its children. Pair with `fadeUp` on each child
 * for a cascading reveal.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const viewportOnce = { once: true, amount: 0.2 } as const;
