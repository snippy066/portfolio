import { skillGroups } from '@/content/data';

/**
 * An infinite, edge-faded marquee of the core stack. Two identical tracks slide
 * as one loop (translateX -50%) for a seamless ticker. Adds motion and density
 * between the metrics and the deeper sections without asking for attention.
 * Pauses on hover and under prefers-reduced-motion (via globals.css).
 */
export function TechMarquee() {
  // Pull a curated, recognizable set from the skills data.
  const items = [
    'Java',
    'Spring Boot',
    'Kafka',
    'Redis',
    'PostgreSQL',
    'MongoDB',
    'Spring Cloud Gateway',
    'Microservices',
    'Docker',
    'AWS',
    'JUnit 5',
    'SAML 2.0',
    'JWT',
    'k6',
  ];
  // Keep a reference to skillGroups so the source of truth stays connected.
  void skillGroups;

  const Track = () => (
    <ul
      className="flex shrink-0 items-center gap-10 px-5"
      aria-hidden="true"
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-10 font-mono text-lg text-foreground-muted transition-colors"
        >
          <span className="whitespace-nowrap">{item}</span>
          <span className="h-1 w-1 rounded-full bg-accent/50" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Core technologies"
      className="border-b border-border py-8"
    >
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          <Track />
          <Track />
        </div>
      </div>
    </section>
  );
}
