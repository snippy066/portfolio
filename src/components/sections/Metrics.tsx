import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { staggerContainer } from '@/lib/animations';
import { metrics } from '@/content/data';

/**
 * The recruiter hook: four headline numbers straight from production work,
 * animated on scroll. Placed immediately under the hero so the first thing a
 * skimming recruiter sees is quantified impact.
 */
export function Metrics() {
  return (
    <section aria-label="Impact metrics" className="border-y border-border bg-surface/30">
      <Container className="py-12 md:py-16">
        <Reveal variants={staggerContainer}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center lg:text-left">
                <dt className="sr-only">{metric.label}</dt>
                <dd>
                  <span className="block font-mono text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                    <AnimatedCounter
                      value={parseFloat(metric.value)}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </span>
                  <span className="mt-2 block text-sm font-medium text-foreground">
                    {metric.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-foreground-muted">
                    {metric.description}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
