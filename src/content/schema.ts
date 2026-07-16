import { z } from 'zod';

/**
 * Zod schemas describe the shape of every piece of portfolio content and act as
 * a runtime guardrail: if `data.ts` is ever edited into an invalid state, the
 * build fails fast with a precise error instead of rendering broken UI.
 * Types are inferred from these schemas (see `@/types`), so the schema is the
 * single source of truth for both validation and typing.
 */

export const metricSchema = z.object({
  /** The number shown large, e.g. "99.5", "2M+", "40" */
  value: z.string().min(1),
  /** Optional prefix rendered before the value, e.g. "<" */
  prefix: z.string().optional(),
  /** Optional suffix rendered after the value, e.g. "%", "K+", "ms" */
  suffix: z.string().optional(),
  label: z.string().min(1),
  description: z.string().min(1),
});

export const highlightSchema = z.object({
  text: z.string().min(1),
});

export const experienceSchema = z.object({
  slug: z.string().min(1),
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
  current: z.boolean().default(false),
  summary: z.string().min(1),
  projects: z
    .array(
      z.object({
        name: z.string().min(1),
        context: z.string().optional(),
        highlights: z.array(z.string().min(1)).min(1),
      }),
    )
    .min(1),
  stack: z.array(z.string().min(1)).min(1),
});

export const projectSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().min(1),
  category: z.string().min(1),
  featured: z.boolean().default(false),
  year: z.string().min(1),
  problem: z.string().min(1),
  context: z.string().min(1),
  architecture: z.array(z.string().min(1)).min(1),
  responsibilities: z.array(z.string().min(1)).min(1),
  challenges: z.array(z.string().min(1)).min(1),
  tradeoffs: z.array(z.string().min(1)).min(1),
  impact: z.array(metricSchema).min(1),
  lessons: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
});

export const skillGroupSchema = z.object({
  category: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
});

export const certificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  year: z.string().min(1),
  url: z.string().url().optional(),
});

export const testimonialSchema = z.object({
  quote: z.string().min(1),
  author: z.string().min(1),
  title: z.string().min(1),
});

export const educationSchema = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  detail: z.string().optional(),
  year: z.string().min(1),
});

export const postSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: z.string().min(1),
  readingTime: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
});
