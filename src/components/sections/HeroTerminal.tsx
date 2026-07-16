'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/**
 * A faux service-boot terminal that streams log lines on view. It's the hero's
 * signature flourish — instantly reads as "backend engineer" and encodes the
 * résumé's headline facts (idempotent consumers, Redis p99, 99.5% reliability)
 * into something alive rather than a bullet list.
 *
 * Under reduced motion it renders all lines immediately, no typing.
 */

type Line = {
  text: string;
  tone?: 'muted' | 'accent' | 'success' | 'prompt';
};

const LINES: Line[] = [
  { text: '$ ./gradlew bootRun', tone: 'prompt' },
  { text: '  notification-service :: Spring Boot 3', tone: 'muted' },
  { text: '→ kafka consumers    idempotent · manual-offset · DLQ', tone: 'accent' },
  { text: '→ redis cache        connected · p99 1.2ms', tone: 'accent' },
  { text: '→ gateway            routing 2M+ req/day · JWT', tone: 'accent' },
  { text: '✔ started in 3.42s   500K+ events/hr · 0 lost', tone: 'success' },
  { text: '✔ delivery reliability 99.5%', tone: 'success' },
];

const toneClass: Record<NonNullable<Line['tone']>, string> = {
  muted: 'text-foreground-muted',
  accent: 'text-foreground-secondary',
  success: 'text-accent',
  prompt: 'text-foreground',
};

export function HeroTerminal() {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setCount(LINES.length);
      return;
    }
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        let i = 0;
        const tick = () => {
          i += 1;
          setCount(i);
          if (i < LINES.length) window.setTimeout(tick, 420);
        };
        window.setTimeout(tick, 500);
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <div className="overflow-hidden rounded-card border border-border bg-surface/80 shadow-2xl backdrop-blur">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-xs text-foreground-muted">
            notification-service — zsh
          </span>
        </div>
        {/* Body */}
        <div className="min-h-[13.5rem] space-y-1.5 p-4 font-mono text-[13px] leading-relaxed">
          {LINES.slice(0, count).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={toneClass[line.tone ?? 'muted']}
            >
              {line.text}
            </motion.p>
          ))}
          {count < LINES.length && (
            <span className="inline-block h-4 w-2 animate-pulse bg-accent align-middle" />
          )}
        </div>
      </div>
    </motion.div>
  );
}
