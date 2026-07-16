'use client';

import { useCountUp } from '@/hooks/useCountUp';

interface AnimatedCounterProps {
  /** The numeric value to count up to, e.g. 99.5, 2, 500. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Decimal places to render (auto-detected from value if omitted). */
  decimals?: number;
  className?: string;
}

/**
 * Renders a number that counts up when scrolled into view. Metrics use this to
 * make the resume's headline figures feel earned rather than static.
 */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals,
  className,
}: AnimatedCounterProps) {
  const { ref, value: current } = useCountUp(value);
  const places =
    decimals ?? (Number.isInteger(value) ? 0 : (value.toString().split('.')[1]?.length ?? 1));

  return (
    <span ref={ref} className={className}>
      {prefix}
      {current.toFixed(places)}
      {suffix}
    </span>
  );
}
