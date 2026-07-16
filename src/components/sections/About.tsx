import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { about, education } from '@/content/data';

/**
 * About: the human context behind the metrics. Two-column on desktop — the
 * narrative on the left, quick facts and education on the right — so it reads
 * fast whether skimmed or read in full.
 */
export function About() {
  return (
    <Section id="about" eyebrow="About" title={about.headline}>
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <Reveal className="space-y-5">
          {about.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-pretty text-base leading-relaxed text-foreground-secondary md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs uppercase tracking-widest text-foreground-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-t border-border pt-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-foreground-muted">
              Education
            </h3>
            {education.map((edu) => (
              <div key={edu.institution} className="mt-4">
                <p className="text-sm font-medium text-foreground">
                  {edu.degree}
                </p>
                <p className="mt-1 text-sm text-foreground-secondary">
                  {edu.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-foreground-muted">
                  {edu.year}
                  {edu.detail ? ` · ${edu.detail}` : ''}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
