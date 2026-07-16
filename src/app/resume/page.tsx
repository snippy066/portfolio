import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import {
  about,
  education,
  experiences,
  metrics,
  skillGroups,
} from '@/content/data';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Résumé',
  description: `The résumé of ${siteConfig.name}, ${siteConfig.role}.`,
  path: '/resume',
});

/**
 * A web-native résumé rendered from the same single source of truth as the rest
 * of the site, with a PDF download for recruiters who want the file. Nothing is
 * duplicated — update data.ts and both the site and this page stay in sync.
 */
export default function ResumePage() {
  return (
    <div className="pt-28 md:pt-36">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md text-sm text-foreground-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <header className="mt-8 flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-lg text-accent">{siteConfig.role}</p>
            <p className="mt-2 font-mono text-sm text-foreground-muted">
              {siteConfig.location} · {siteConfig.email}
            </p>
          </div>
          <a
            href={siteConfig.links.resumePdf}
            download
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-accent px-6 text-sm font-medium text-background transition-all hover:bg-accent/90 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </header>

        {/* Summary */}
        <Reveal className="py-8">
          <p className="text-pretty leading-relaxed text-foreground-secondary">
            {about.paragraphs[0]}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="sr-only">{metric.label}</dt>
                <dd className="font-mono text-2xl font-semibold text-accent">
                  {metric.prefix}
                  {metric.value}
                  {metric.suffix}
                </dd>
                <dd className="text-xs text-foreground-muted">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Experience */}
        <section className="border-t border-border py-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            Experience
          </h2>
          <div className="mt-6 space-y-8">
            {experiences.map((exp) => (
              <div key={exp.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium text-foreground">
                    {exp.role} · {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-foreground-muted">
                    {exp.start} — {exp.end}
                  </span>
                </div>
                {exp.projects.map((project) => (
                  <div key={project.name} className="mt-4">
                    <p className="text-sm font-medium text-foreground-secondary">
                      {project.name}
                      {project.context ? ` — ${project.context}` : ''}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm leading-relaxed text-foreground-secondary"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 flex-none rounded-full bg-accent"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-border py-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            Skills
          </h2>
          <div className="mt-6 space-y-4">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="grid gap-2 sm:grid-cols-[160px_1fr]"
              >
                <span className="text-sm font-medium text-foreground">
                  {group.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="border-t border-border py-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            Education
          </h2>
          <div className="mt-6 space-y-4">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <p className="font-medium text-foreground">{edu.degree}</p>
                  <p className="text-sm text-foreground-secondary">
                    {edu.institution}
                    {edu.detail ? ` · ${edu.detail}` : ''}
                  </p>
                </div>
                <span className="font-mono text-xs text-foreground-muted">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
