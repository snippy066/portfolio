import type { MetadataRoute } from 'next';
import { projects } from '@/content/data';
import { siteConfig } from '@/lib/site';

/**
 * Generated sitemap covering static routes and every project case study.
 * Uses a fixed lastModified (Date.now is unavailable in some build contexts and
 * churn in the sitemap adds no SEO value here).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/resume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
