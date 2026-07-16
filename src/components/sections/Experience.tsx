import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';
import { Tag } from '@/components/ui/Tag';
import { experiences } from '@/content/data';

/**
 * Experience timeline. A vertical rail with a node per role; each role expands
 * into its projects and impact bullets. Impact-driven writing throughout —
 * outcomes and numbers, not responsibilities.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've made an impact"
      description="Roles chosen for ownership and scale. Every bullet is an outcome — what changed, by how much."
    >
      <ol className="relative space-y-12">
        {/* The timeline rail */}
        <div
          aria-hidden
          className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[9px]"
        />

        {experiences.map((exp) => (
          <li key={exp.slug} className="relative pl-10 md:pl-12">
            {/* Node */}
            <span
              aria-hidden
              className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-accent/50 bg-background md:h-5 md:w-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent md:h-2 md:w-2" />
            </span>

            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {exp.role}{' '}
                  <span className="text-foreground-secondary">
                    · {exp.company}
                  </span>
                </h3>
                <span className="flex items-center gap-3 font-mono text-xs text-foreground-muted">
                  {exp.start} — {exp.end}
                  {exp.current && <Badge pulse>Current</Badge>}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-foreground-muted">
                {exp.location}
              </p>
              <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-foreground-secondary">
                {exp.summary}
              </p>

              <div className="mt-6 space-y-6">
                {exp.projects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-card border border-border bg-surface/50 p-5 md:p-6"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-medium text-foreground">
                        {project.name}
                      </h4>
                      {project.context && (
                        <span className="font-mono text-xs text-accent">
                          {project.context}
                        </span>
                      )}
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-foreground-secondary"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 flex-none rounded-full bg-accent"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
