import Link from 'next/link';
import { ArrowUpRight, PenLine } from 'lucide-react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { posts } from '@/content/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Writing',
  description:
    'Notes on backend engineering, distributed systems, performance and reliability by Priyanka Thakur.',
  path: '/blog',
});

/**
 * Blog index. Renders posts from the typed `posts` array (wire to MDX later).
 * While empty it shows a deliberate, on-brand empty state rather than a broken
 * or hollow page.
 */
export default function BlogPage() {
  return (
    <div className="pt-28 md:pt-36">
      <Container>
        <header className="max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Writing
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Notes on building reliable systems
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground-secondary">
            Occasional writing on backend architecture, distributed systems,
            performance and the trade-offs behind them.
          </p>
        </header>

        {posts.length === 0 ? (
          <Reveal className="my-20">
            <Card className="flex flex-col items-center gap-4 px-6 py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-accent">
                <PenLine className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-medium text-foreground">
                First post in progress
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-foreground-secondary">
                I’m writing up a deep-dive on idempotent Kafka consumers and
                zero-loss event processing. Check back soon — or reach out and
                I’ll share it directly.
              </p>
              <Link
                href="/#contact"
                className="mt-2 inline-flex items-center gap-2 text-sm text-accent hover:underline"
              >
                Get notified
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          </Reveal>
        ) : (
          <ul className="my-16 space-y-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <Reveal>
                  <Card interactive>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex flex-col gap-3 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:p-7"
                    >
                      <div className="flex items-center gap-3 font-mono text-xs text-foreground-muted">
                        <time>{post.date}</time>
                        <span aria-hidden>·</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h2 className="text-xl font-semibold tracking-tight text-foreground">
                        {post.title}
                      </h2>
                      <p className="text-pretty leading-relaxed text-foreground-secondary">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {post.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </Link>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </div>
  );
}
