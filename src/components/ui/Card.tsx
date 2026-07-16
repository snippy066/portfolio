import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Adds an accent-tinted hover treatment for interactive cards. */
  interactive?: boolean;
}

/**
 * Surface primitive: hairline border, subtle background, rounded corners.
 * `interactive` layers on the hover lift/glow used by clickable cards.
 */
export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-border bg-surface',
        interactive &&
          'group relative transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-hover hover:shadow-glow',
        className,
      )}
    >
      {children}
    </div>
  );
}
