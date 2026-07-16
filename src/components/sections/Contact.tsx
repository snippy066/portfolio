import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site';

const channels = [
  {
    label: 'Email',
    value: siteConfig.email,
    href: siteConfig.links.email,
    Icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'in/priyankathk',
    href: siteConfig.links.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'snippy066',
    href: siteConfig.links.github,
    Icon: Github,
    external: true,
  },
];

/**
 * Contact: a confident closing CTA plus direct channels. No form by design —
 * fewer clicks, zero backend, and recruiters get to reach out however they
 * prefer. Email is the primary path.
 */
export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-section">
      <Container>
        <Reveal>
          <div className="gradient-ring relative overflow-hidden rounded-card border border-border bg-surface p-8 md:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]"
            />
            <div className="relative">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                <span className="h-px w-6 bg-accent" aria-hidden />
                Contact
              </span>
              <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Let’s build something reliable.
              </h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-foreground-secondary md:text-lg">
                I’m open to senior backend and platform roles. If you’re hiring
                for scale, reliability or distributed systems, I’d love to talk.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={siteConfig.links.email} size="lg">
                  <Mail className="h-4 w-4" />
                  Email me
                </Button>
                <Button
                  href={siteConfig.links.resume}
                  variant="secondary"
                  size="lg"
                >
                  View resume
                </Button>
                <span className="inline-flex items-center gap-2 pl-2 font-mono text-xs text-foreground-muted">
                  <MapPin className="h-4 w-4" />
                  {siteConfig.location}
                </span>
              </div>

              <div className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
                {channels.map(({ label, value, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-accent" />
                      <span>
                        <span className="block font-mono text-xs text-foreground-muted">
                          {label}
                        </span>
                        <span className="block text-sm text-foreground">
                          {value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-foreground-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
