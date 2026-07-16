import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { Badge } from '@/components/ui/Badge';
import { getProjectBySlug, projects } from '@/content/data';
import { buildMetadata } from '@/lib/seo';
import type { Project } from '@/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every case study at build time for instant loads + perfect SEO. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: 'Project not found' });

  return buildMetadata({
    title: project.name,
    description: project.tagline,
    path: `/projects/${project.slug}`,
  });
}

/** A reusable labelled list block used for the case-study body sections. */
function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal className="border-t border-border py-8">
      <div className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
          {title}
        </h2>
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 text-pretty leading-relaxed text-foreground-secondary"
            >
              <span
                aria-hidden
                className="mt-2.5 h-1 w-1 flex-none rounded-full bg-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project: Project | undefined = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="pt-28 md:pt-36">
      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-md text-sm text-foreground-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {project.category}
            </span>
            <Badge>{project.year}</Badge>
          </div>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground-secondary">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </header>

        {/* Impact strip */}
        <Reveal className="mt-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-card border border-border bg-surface/50 p-6 md:grid-cols-4 md:p-8">
            {project.impact.map((metric) => (
              <div key={metric.label}>
                <dt className="sr-only">{metric.label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold text-accent md:text-4xl">
                    {metric.prefix}
                    {metric.value}
                    {metric.suffix}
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

        {/* Narrative */}
        <div className="mx-auto mt-16 max-w-4xl">
          <Reveal className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              The problem
            </h2>
            <div className="space-y-4">
              <p className="text-pretty text-lg leading-relaxed text-foreground">
                {project.problem}
              </p>
              <p className="text-pretty leading-relaxed text-foreground-secondary">
                {project.context}
              </p>
            </div>
          </Reveal>

          <div className="mt-8">
            <DetailBlock title="Architecture" items={project.architecture} />
            <DetailBlock
              title="My responsibilities"
              items={project.responsibilities}
            />
            <DetailBlock title="Challenges" items={project.challenges} />
            <DetailBlock title="Trade-offs" items={project.tradeoffs} />

            <Reveal className="border-t border-border py-8">
              <div className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
                <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                  Lessons learned
                </h2>
                <p className="text-pretty text-lg leading-relaxed text-foreground">
                  {project.lessons}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Footer CTA */}
        <Reveal className="my-16 flex flex-col items-start gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground-secondary">
            Want the full story? Let’s talk through the design decisions.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background transition-all hover:bg-accent/90 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Get in touch
          </Link>
        </Reveal>
      </Container>
    </article>
  );
}
