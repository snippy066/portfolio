import { cn } from '@/lib/utils';

interface TagProps {
  children: string;
  className?: string;
}

/** A tech-stack pill. Monospaced to read as "code / tooling". */
export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground-secondary',
        className,
      )}
    >
      {children}
    </span>
  );
}
