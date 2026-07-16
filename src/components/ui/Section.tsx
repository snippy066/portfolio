import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  /** When false, the section spans full width (no Container). */
  contained?: boolean;
}

/**
 * The standard page section: consistent vertical rhythm, an optional labelled
 * heading block (eyebrow + title + description) and a scroll-anchor id.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  contained = true,
}: SectionProps) {
  const header = (eyebrow || title || description) && (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
          <span className="h-px w-6 bg-accent" aria-hidden />
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-foreground-secondary md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );

  return (
    <section
      id={id}
      className={cn('scroll-mt-24 py-20 md:py-section', className)}
    >
      {contained ? (
        <Container>
          {header}
          {children}
        </Container>
      ) : (
        <>
          {header}
          {children}
        </>
      )}
    </section>
  );
}
