'use client';

import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * A card that follows the cursor with a soft radial "spotlight" glow. The glow
 * position is written to CSS custom properties on pointer-move (no React state,
 * so it stays cheap even across a grid of cards). The border also brightens on
 * hover. Falls back gracefully — with no pointer, it's just a static card.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    node.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        'group/spot relative overflow-hidden rounded-card border border-border bg-surface transition-colors duration-300 hover:border-accent/40',
        className,
      )}
    >
      {/* Spotlight layer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            'radial-gradient(400px circle at var(--spot-x) var(--spot-y), var(--color-accent-glow), transparent 40%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
