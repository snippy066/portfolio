'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { MobileNav } from '@/components/layout/MobileNav';
import { navLinks, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Sticky top navigation. Transparent over the hero, then gains a blurred
 * background and border once the user scrolls — a small touch that signals
 * polish. Desktop shows inline anchors; mobile defers to <MobileNav>.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-content items-center justify-between px-6 md:px-8"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-md font-mono text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`${siteConfig.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-accent transition-colors group-hover:border-accent/50">
            {siteConfig.monogram}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-foreground-secondary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            href={siteConfig.links.github}
            external
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            GitHub
          </Button>
          <Button
            href="/#contact"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Get in touch
          </Button>
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
