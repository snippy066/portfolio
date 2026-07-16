import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Otter } from '@/components/effects/Otter';
import { navLinks, siteConfig } from '@/lib/site';

const socials = [
  { label: 'GitHub', href: siteConfig.links.github, Icon: Github, external: true },
  {
    label: 'LinkedIn',
    href: siteConfig.links.linkedin,
    Icon: Linkedin,
    external: true,
  },
  { label: 'Email', href: siteConfig.links.email, Icon: Mail, external: false },
];

/** Site footer: navigation recap, socials, and a build-time-safe year. */
export function Footer() {
  // Static year avoids hydration mismatch; bump manually or via a build step.
  const year = 2026;

  return (
    <footer className="border-t border-border bg-surface/30">
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-accent">
                {siteConfig.monogram}
              </span>
              {siteConfig.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-foreground-secondary">
              {siteConfig.shortBio}
            </p>
            <div className="mt-6 flex items-end gap-3">
              <Otter className="-ml-2 cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent" />
              <p className="mb-3 font-mono text-xs text-foreground-muted">
                say hi 👋
              </p>
            </div>
          </div>

          <div className="flex gap-16">
            <nav aria-label="Footer">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-foreground-muted">
                Navigate
              </h3>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground-secondary transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-foreground-muted">
                Connect
              </h3>
              <ul className="space-y-2.5">
                {socials.map(({ label, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Built with Next.js, TypeScript &amp;
            Tailwind.
          </p>
          <p className="font-mono">{siteConfig.location}</p>
        </div>
      </Container>
    </footer>
  );
}
