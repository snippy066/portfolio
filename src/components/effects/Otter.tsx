'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/**
 * A hand-drawn SVG otter mascot — a small moment of delight in an otherwise
 * serious portfolio. It gently bobs as if floating, blinks on a loose interval,
 * and waves (with a punny bubble) when you hover or focus it.
 *
 * Every animation is guarded by prefers-reduced-motion: the otter then sits
 * perfectly still, eyes open. Purely decorative, so the wrapper is aria-hidden
 * but remains keyboard-focusable to trigger the wave for pointer-free users.
 */

const FUR = '#a8804f';
const FUR_DARK = '#8a6840';
const BELLY = '#ecd9bb';
const DARK = '#2a2320';

export function Otter({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [blink, setBlink] = useState(false);
  const [active, setActive] = useState(false);

  // Loose, natural-feeling blink loop.
  useEffect(() => {
    if (reduced) return;
    let timer: number;
    const loop = () => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 150);
      timer = window.setTimeout(loop, 2400 + Math.random() * 2600);
    };
    timer = window.setTimeout(loop, 1800);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const waving = active && !reduced;

  return (
    <div
      className={className}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      tabIndex={0}
      role="img"
      aria-label="An otter mascot waving hello"
    >
      <div className="relative w-fit">
        {/* Pun bubble on hover/focus */}
        <AnimatePresence>
          {active && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground shadow-glow"
            >
              otterly reliable systems
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-border bg-surface" />
            </motion.span>
          )}
        </AnimatePresence>

        <motion.svg
          width="132"
          height="150"
          viewBox="0 0 220 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={reduced ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="overflow-visible"
        >
          {/* Soft floor shadow */}
          <motion.ellipse
            cx="110"
            cy="224"
            rx="66"
            ry="10"
            fill="#000"
            opacity="0.25"
            animate={reduced ? undefined : { rx: [66, 58, 66], opacity: [0.25, 0.18, 0.25] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Tail */}
          <path
            d="M120 196c26 20 58 16 74 2-18 2-30-6-42-20z"
            fill={FUR_DARK}
          />

          {/* Feet */}
          <ellipse cx="90" cy="204" rx="16" ry="11" fill={FUR_DARK} />
          <ellipse cx="130" cy="204" rx="16" ry="11" fill={FUR_DARK} />
          <ellipse cx="90" cy="203" rx="9" ry="6" fill={BELLY} opacity="0.7" />
          <ellipse cx="130" cy="203" rx="9" ry="6" fill={BELLY} opacity="0.7" />

          {/* Body */}
          <ellipse cx="110" cy="152" rx="54" ry="58" fill={FUR} />
          <ellipse cx="110" cy="162" rx="34" ry="42" fill={BELLY} />

          {/* Resting arm holding an emerald pebble (otters keep favourites) */}
          <ellipse
            cx="146"
            cy="150"
            rx="14"
            ry="24"
            transform="rotate(28 146 150)"
            fill={FUR}
          />
          <circle cx="128" cy="168" r="10" fill="var(--color-accent)" />
          <circle cx="124" cy="164" r="3" fill="#fff" opacity="0.55" />

          {/* Waving arm — pivots at the shoulder */}
          <motion.g
            style={{ transformOrigin: '74px 132px', transformBox: 'fill-box' }}
            animate={
              waving
                ? { rotate: [0, -18, 6, -18, 0] }
                : reduced
                  ? { rotate: 0 }
                  : { rotate: [0, -4, 0] }
            }
            transition={
              waving
                ? { duration: 0.9, ease: 'easeInOut' }
                : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <ellipse
              cx="64"
              cy="112"
              rx="13"
              ry="26"
              transform="rotate(-24 64 112)"
              fill={FUR}
            />
            <circle cx="50" cy="90" r="12" fill={FUR} />
          </motion.g>

          {/* Head */}
          <circle cx="110" cy="90" r="44" fill={FUR} />

          {/* Ears */}
          <circle cx="76" cy="58" r="12" fill={FUR} />
          <circle cx="144" cy="58" r="12" fill={FUR} />
          <circle cx="76" cy="58" r="5" fill={FUR_DARK} />
          <circle cx="144" cy="58" r="5" fill={FUR_DARK} />

          {/* Muzzle */}
          <ellipse cx="110" cy="104" rx="26" ry="22" fill={BELLY} />

          {/* Cheeks */}
          <circle cx="84" cy="104" r="7" fill="#e0a37a" opacity="0.5" />
          <circle cx="136" cy="104" r="7" fill="#e0a37a" opacity="0.5" />

          {/* Eyes (blink by squashing) */}
          <motion.ellipse
            cx="93"
            cy="86"
            rx="6.5"
            ry="7.5"
            fill={DARK}
            style={{ transformOrigin: '93px 86px', transformBox: 'fill-box' }}
            animate={{ scaleY: blink ? 0.12 : 1 }}
            transition={{ duration: 0.08 }}
          />
          <motion.ellipse
            cx="127"
            cy="86"
            rx="6.5"
            ry="7.5"
            fill={DARK}
            style={{ transformOrigin: '127px 86px', transformBox: 'fill-box' }}
            animate={{ scaleY: blink ? 0.12 : 1 }}
            transition={{ duration: 0.08 }}
          />
          <circle cx="95" cy="83" r="2" fill="#fff" />
          <circle cx="129" cy="83" r="2" fill="#fff" />

          {/* Nose + mouth */}
          <path
            d="M104 98c0-3.3 2.7-6 6-6s6 2.7 6 6-6 7-6 7-6-3.7-6-7z"
            fill={DARK}
          />
          <path
            d="M110 105v6M110 111c-4 0-7-2-8-5M110 111c4 0 7-2 8-5"
            stroke={DARK}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Whiskers */}
          <g stroke={FUR_DARK} strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
            <path d="M84 100c-12 1-20 4-26 8" />
            <path d="M84 106c-12 3-19 7-24 12" />
            <path d="M136 100c12 1 20 4 26 8" />
            <path d="M136 106c12 3 19 7 24 12" />
          </g>
        </motion.svg>
      </div>
    </div>
  );
}
