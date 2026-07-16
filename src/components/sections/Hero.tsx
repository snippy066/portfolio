'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Aurora } from '@/components/effects/Aurora';
import { HeroTerminal } from '@/components/sections/HeroTerminal';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { siteConfig } from '@/lib/site';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Headline reveal: each word fades and rises a little into place. No overflow
 * clipping (that would cut the tops of large glyphs), so it stays crisp at any
 * font size.
 */
function WordReveal({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: '0.35em' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: EASE }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Above-the-fold hero. Two columns on desktop: the pitch on the left, the live
 * boot terminal on the right, over a drifting aurora backdrop. Content is static
 * on scroll — deliberately, so nothing slides under the navbar or fades awkwardly
 * as the user moves down the page.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-28 md:pb-24 md:pt-36 lg:pt-40">
      <Aurora />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: pitch */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <Badge pulse>Available for senior backend roles</Badge>
            </motion.div>

            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
              <WordReveal text={siteConfig.name} className="block" />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="mt-1 block animate-gradient-pan bg-[length:200%_auto] bg-gradient-to-r from-accent via-accent-secondary to-accent bg-clip-text pb-1 text-transparent"
              >
                {siteConfig.role}
              </motion.span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground-secondary md:text-lg"
            >
              I design and own production-grade microservices — the notification
              pipelines, API gateways and event backbones that stay reliable at
              scale. 4+ years across MedTech, AI and Telecom.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <Button href="/#projects" size="lg">
                  View my work
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </MagneticButton>
              <Button href="/#contact" variant="secondary" size="lg">
                Get in touch
              </Button>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground-secondary transition-all hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground-secondary transition-all hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: live terminal */}
          <div className="flex justify-center lg:justify-end">
            <HeroTerminal />
          </div>
        </div>
      </Container>
    </section>
  );
}
