import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

/**
 * Builds a consistent Metadata object for any page. Pass a page-specific title,
 * description or path and inherit the site defaults for everything else.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = '/',
}: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.title;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

/**
 * JSON-LD structured data describing the person behind the site. Injected once
 * in the root layout so search engines can build a rich knowledge panel.
 */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    email: siteConfig.email,
    url: siteConfig.url,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gurgaon',
      addressCountry: 'IN',
    },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: siteConfig.keywords,
  };
}
