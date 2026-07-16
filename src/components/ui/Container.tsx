import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/**
 * Centered content column with the site's max width and responsive gutters.
 * Every section composes this so horizontal rhythm is identical everywhere.
 */
export function Container({
  as: Tag = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full max-w-content px-6 md:px-8', className)}>
      {children}
    </Tag>
  );
}
