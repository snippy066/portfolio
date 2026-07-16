import type { z } from 'zod';
import type {
  certificationSchema,
  educationSchema,
  experienceSchema,
  highlightSchema,
  metricSchema,
  postSchema,
  projectSchema,
  skillGroupSchema,
  testimonialSchema,
} from '@/content/schema';

/**
 * All content types are inferred from the Zod schemas so validation and typing
 * can never disagree. Import these anywhere the UI consumes content.
 */
export type Metric = z.infer<typeof metricSchema>;
export type Highlight = z.infer<typeof highlightSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Post = z.infer<typeof postSchema>;
