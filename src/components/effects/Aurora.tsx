'use client';

/**
 * Ambient animated backdrop: slowly drifting accent "aurora" blobs behind a
 * fine dotted grid. Pure CSS animation (transform/opacity only) so it's cheap
 * and pauses under prefers-reduced-motion via the global media query in
 * globals.css. Decorative — always aria-hidden.
 */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Dotted grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] [background-size:34px_34px] opacity-[0.35]" />
      {/* Fade grid toward the bottom so it dissolves into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Drifting blobs */}
      <div className="aurora-blob absolute -left-24 top-[-6rem] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[110px]" />
      <div className="aurora-blob-2 absolute right-[-6rem] top-[2rem] h-[22rem] w-[22rem] rounded-full bg-accent-secondary/20 blur-[120px]" />
      <div className="aurora-blob-3 absolute left-1/3 top-[8rem] h-[18rem] w-[18rem] rounded-full bg-emerald-400/10 blur-[100px]" />
    </div>
  );
}
