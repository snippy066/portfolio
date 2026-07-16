import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TiltCard } from '@/components/ui/TiltCard';
import { Tag } from '@/components/ui/Tag';
import { featuredProjects } from '@/content/data';

/**
 * Featured projects grid. Each card gets a cursor-tracking spotlight and a
 * subtle 3D tilt, is fully clickable to the case study, and surfaces the single
 * strongest metric — enough to earn the click without dumping the whole story.
 */
export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected case studies"
      description="Each one written the way I'd explain it in a system-design interview: the problem, the architecture, the trade-offs, and the numbers."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project, index) => {
          const headline = project.impact[0];
          return (
            <Reveal
              key={project.slug}
              delay={index * 0.05}
              className="h-full [perspective:1200px]"
            >
              <TiltCard className="h-full">
                <SpotlightCard className="group h-full">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset md:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-widest text-accent">
                        {project.category}
                      </span>
                      <ArrowUpRight className="h-5 w-5 flex-none text-foreground-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-foreground-secondary">
                      {project.tagline}
                    </p>

                    {headline && (
                      <div className="mt-6 flex items-baseline gap-2">
                        <span className="font-mono text-2xl font-semibold text-accent">
                          {headline.prefix}
                          {headline.value}
                          {headline.suffix}
                        </span>
                        <span className="text-xs text-foreground-muted">
                          {headline.label}
                        </span>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                      {project.stack.length > 4 && (
                        <Tag>{`+${project.stack.length - 4}`}</Tag>
                      )}
                    </div>
                  </Link>
                </SpotlightCard>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
