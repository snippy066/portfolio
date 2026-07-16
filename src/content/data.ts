import {
  certificationSchema,
  educationSchema,
  experienceSchema,
  metricSchema,
  postSchema,
  projectSchema,
  skillGroupSchema,
  testimonialSchema,
} from '@/content/schema';
import type {
  Certification,
  Education,
  Experience,
  Metric,
  Post,
  Project,
  SkillGroup,
  Testimonial,
} from '@/types';
import { z } from 'zod';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Every section on the site renders from this file. Update content here; never
 *  touch JSX. Each export is validated by its Zod schema at module load, so an
 *  invalid edit fails the build with a precise path to the mistake.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Short elevator statement used in the About section. */
export const about = {
  headline: 'I build backend systems that stay up when it matters.',
  paragraphs: [
    'I’m a Senior Java Backend Engineer with 4+ years designing and owning production-grade microservices across MedTech, AI and Telecom. My work lives in the parts of a product users never see but always feel — the notification pipeline that never drops a message, the gateway that absorbs traffic spikes, the cache layer that quietly cuts latency.',
    'I care about the boring things that make systems trustworthy: idempotency, retries, dead-letter queues, observability, and clear trade-offs written down before code is merged. I like turning a vague reliability problem into a measurable one, then closing the gap with numbers to show for it.',
    'Lately I’ve been deep in performance — leading a Java 21→25 migration for services at 6,000+ peak requests/second with zero downtime, and moving in-process caches to a centralized Redis layer to cut database load and tail latency.',
  ],
  facts: [
    { label: 'Experience', value: '4+ years' },
    { label: 'Based in', value: 'Gurgaon, India' },
    { label: 'Focus', value: 'Distributed systems' },
    { label: 'Domains', value: 'MedTech · AI · Telecom' },
  ],
} as const;

/** Headline metrics shown beneath the hero. These are the recruiter hooks. */
export const metrics: Metric[] = z.array(metricSchema).parse([
  {
    value: '99.5',
    suffix: '%',
    label: 'Delivery reliability',
    description:
      'Notification service across email, push and in-app at production scale.',
  },
  {
    value: '2',
    suffix: 'M+',
    label: 'Daily requests',
    description:
      'Fronted by a Spring Cloud Gateway with centralized auth and rate limiting.',
  },
  {
    value: '500',
    suffix: 'K+',
    label: 'Events / hour',
    description:
      'Idempotent Kafka consumers with manual offsets and DLQ — zero message loss.',
  },
  {
    value: '40',
    suffix: '%',
    label: 'Latency reduction',
    description:
      'Via Redis caching, TTL tuning and targeted cache invalidation.',
  },
]);

/** Career timeline. Ordered most-recent first. */
export const experiences: Experience[] = z.array(experienceSchema).parse([
  {
    slug: 'fiftyfive-technologies',
    company: 'Fiftyfive Technologies',
    role: 'Senior Software Engineer',
    location: 'Gurgaon, India',
    start: 'Oct 2022',
    end: 'Present',
    current: true,
    summary:
      'Own production-grade backend services across a MedTech ALM platform, a generative-AI product, and telecom tooling — from notification pipelines to API gateways to performance migrations.',
    projects: [
      {
        name: 'MatrixReq — ISO 27001 & 13485 MedTech ALM Platform',
        context: '300+ enterprise clients',
        highlights: [
          'Architected a notification service processing 50,000+ daily messages across email, push and in-app channels, hitting 99.5% delivery reliability with retries and dead-letter queues.',
          'Designed and shipped SAML 2.0 SSO with tenant-specific configuration and IdP integration, cutting enterprise onboarding from 3 days to under 4 hours for 20+ customers.',
          'Led security and compliance work — AES-256 encryption, audit-trail logging and password-policy enforcement for ISO 27001 and 21 CFR Part 11.',
          'Delivered 15+ versioned REST APIs with schema validation and client-specific rate limiting, supporting 300+ concurrent integrations with zero breaking changes.',
        ],
      },
      {
        name: 'QxLab AI — Generative AI Platform',
        context: '14M+ active users',
        highlights: [
          'Configured Spring Cloud Gateway to handle 2M+ daily requests, centralizing JWT authentication, rate limiting and service routing.',
          'Reduced API latency by 40% and PostgreSQL read load by 35% through Redis caching, TTL optimization and targeted invalidation.',
          'Engineered idempotent Kafka consumers with retry handling, manual offset management and DLQ routing — 500,000+ events/hour with zero message loss.',
          'Raised automated test coverage to 85% with JUnit 5 and Mockito while mentoring the team, reducing production defects by 60%.',
        ],
      },
      {
        name: 'Nokia — Cloud & Network Services',
        highlights: [
          'Built Java-based Jira plugins, automation workflows and role-based access controls, improving task tracking across 500+ engineers.',
          'Automated release-version management, eliminating 12+ hours of manual effort per sprint and cutting release errors by 70%.',
          'Integrated 5+ Jira REST APIs for bi-directional sync between project management and CI/CD systems.',
        ],
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Kafka',
      'Redis',
      'PostgreSQL',
      'MongoDB',
      'SAML 2.0',
      'JUnit 5',
      'Mockito',
    ],
  },
  {
    slug: 'shardings-technologies',
    company: 'Shardings Technologies',
    role: 'Software Development Engineer',
    location: 'Pune, India',
    start: 'Mar 2022',
    end: 'Oct 2022',
    current: false,
    summary:
      'Built a real-time video streaming platform end to end — signaling, media pipeline and lifecycle APIs under heavy concurrency.',
    projects: [
      {
        name: 'Real-Time Video Streaming Platform',
        highlights: [
          'Developed a WebRTC-based live streaming platform with signaling, peer-connection management and adaptive bitrate control, supporting 500+ concurrent sessions.',
          'Integrated the YouTube Data API and optimized media workflows, cutting buffering by 55% and improving load times from 4.2s to 1.9s.',
          'Built Spring Boot REST APIs for session lifecycle and media-stream management, holding sub-100ms response times under 500+ concurrent connections.',
        ],
      },
    ],
    stack: ['Java', 'Spring Boot', 'WebRTC', 'REST APIs', 'YouTube Data API'],
  },
]);

/** Featured case studies. `featured` controls appearance on the home grid. */
export const projects: Project[] = z.array(projectSchema).parse([
  {
    slug: 'qopla-performance-migration',
    name: 'Java 21→25 Migration & Centralized Caching',
    tagline:
      'Migrated a high-throughput platform to Java 25 and centralized its caching — zero downtime, lower latency, less database load.',
    category: 'Performance Engineering',
    featured: true,
    year: '2026',
    problem:
      'A cloud-kitchen platform ran services handling ~300 average and 6,000+ peak requests/second on Java 21, with caches living in-process on every instance. That meant duplicated cache memory, inconsistent hit rates across instances, and database load that scaled with the fleet rather than with real demand.',
    context:
      'Qopla (Cloud Kitchen Platform). The migration had to happen with zero production downtime while the platform kept serving live traffic at peak.',
    architecture: [
      'Phased Java 21→25 runtime migration behind feature validation, upgrading dependencies and language level service by service to avoid a big-bang cutover.',
      'Replaced local, in-process caches with a centralized Redis layer shared across service instances, giving a single consistent cache with predictable eviction.',
      'Introduced TTL and invalidation strategies so cache freshness matched each data domain rather than a one-size-fits-all expiry.',
      'Tuned MongoDB connection pooling to remove a throughput ceiling exposed once caching shifted the bottleneck.',
    ],
    responsibilities: [
      'Independently owned the caching migration end to end — design, rollout and validation.',
      'Contributed to the Java 21→25 migration across services with zero production downtime.',
      'Designed and ran the load-testing strategy to baseline and prove every change.',
    ],
    challenges: [
      'Proving safety before rollout: built k6 load tests using ramping-vus and ramping-arrival-rate executors to baseline current behaviour and validate each change under realistic and worst-case load.',
      'Avoiding cache stampedes and stale reads when moving from per-instance to shared caching.',
      'Keeping the migration invisible to users at 6,000+ peak requests/second.',
    ],
    tradeoffs: [
      'Centralized Redis adds a network hop versus in-process caching — accepted because consistency, memory efficiency and lower database load outweighed the sub-millisecond local-read advantage.',
      'Phased migration is slower than a big-bang cutover but eliminates the blast radius of a single bad release.',
    ],
    impact: [
      {
        value: '30',
        suffix: '%',
        label: 'Lower DB load',
        description: 'Targeting 30–40% reduction via centralized caching.',
      },
      {
        value: '20',
        suffix: '%',
        label: 'Faster P95',
        description: '20–30% P95 improvement from bottleneck analysis.',
      },
      {
        value: '25',
        suffix: '%',
        label: 'More throughput',
        description: 'From MongoDB connection-pool tuning.',
      },
      {
        value: '0',
        label: 'Downtime',
        description: 'Zero production downtime through the migration.',
      },
    ],
    lessons:
      'Performance work is a measurement discipline first and a coding discipline second. Baselining with k6 before touching anything meant every claim — lower DB load, faster P95, higher throughput — came with a number, and rollout decisions were data-driven rather than hopeful.',
    stack: [
      'Java 25',
      'Spring Boot',
      'Redis',
      'MongoDB',
      'k6',
      'JVM Tuning',
    ],
  },
  {
    slug: 'matrixreq-notification-service',
    name: 'Multi-Tenant Notification Microservice',
    tagline:
      'A Spring Boot service delivering push, in-app and email across 300+ tenants at 99.5% reliability.',
    category: 'Distributed Systems',
    featured: true,
    year: '2024',
    problem:
      'An ISO 27001 & 13485 compliant MedTech ALM platform needed guaranteed, auditable delivery of notifications across email, push and in-app channels for 300+ enterprise tenants — where a dropped compliance notification is not an acceptable failure mode.',
    context:
      'MatrixReq. Notifications feed regulated workflows, so reliability and auditability were first-class requirements, not nice-to-haves.',
    architecture: [
      'Channel-agnostic delivery pipeline fanning a single event out to email, push and in-app with per-channel adapters.',
      'Retry mechanisms with backoff, plus dead-letter queues to isolate poison messages without blocking the stream.',
      'Per-tenant configuration so each of 300+ tenants controls routing and preferences independently.',
      'Audit-trail logging to satisfy ISO 27001 and 21 CFR Part 11 traceability.',
    ],
    responsibilities: [
      'Architected and owned the service end to end.',
      'Designed the retry and DLQ strategy that underpins the 99.5% reliability figure.',
      'Implemented tenant isolation and audit logging for compliance.',
    ],
    challenges: [
      'Delivering reliably across three channels with very different failure characteristics behind one consistent contract.',
      'Isolating one tenant’s failures or spikes from the other 299.',
      'Making delivery auditable end to end for regulators.',
    ],
    tradeoffs: [
      'At-least-once delivery with idempotent handling was chosen over exactly-once — simpler, more robust, and acceptable given idempotent consumers.',
      'DLQ isolation over infinite in-line retries keeps the pipeline flowing while preserving failed messages for inspection.',
    ],
    impact: [
      {
        value: '99.5',
        suffix: '%',
        label: 'Delivery reliability',
        description: 'Across email, push and in-app.',
      },
      {
        value: '50',
        suffix: 'K+',
        label: 'Daily messages',
        description: 'Processed across all channels.',
      },
      {
        value: '300',
        suffix: '+',
        label: 'Tenants',
        description: 'Each independently configurable.',
      },
    ],
    lessons:
      'Reliability at scale is mostly about what you do when things fail. Retries, DLQs and idempotency turned an unreliable multi-channel problem into a system with a number you can put on a compliance report.',
    stack: [
      'Java',
      'Spring Boot',
      'Kafka',
      'Redis',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    slug: 'qxlab-gateway-kafka-pipeline',
    name: 'API Gateway & Kafka Event Pipeline',
    tagline:
      'Spring Cloud Gateway fronting 2M+ daily requests, with idempotent Kafka consumers at 500K+ events/hour and zero loss.',
    category: 'Platform Engineering',
    featured: true,
    year: '2023',
    problem:
      'A generative-AI platform with 14M+ active users needed a single front door for auth, rate limiting and routing across many microservices — and an event backbone that could absorb 500,000+ events/hour without losing or double-processing a single message.',
    context:
      'QxLab AI. Scale and correctness at once: heavy read traffic plus an event pipeline where duplicates or losses would corrupt downstream state.',
    architecture: [
      'Spring Cloud Gateway centralizing JWT authentication, rate limiting and service routing for 2M+ daily requests.',
      'Redis caching with TTL optimization and targeted invalidation to shield PostgreSQL from read pressure.',
      'Idempotent Kafka consumers with manual offset management and DLQ routing for exactly-effect-once processing.',
    ],
    responsibilities: [
      'Configured and owned the gateway layer and its cross-cutting concerns.',
      'Designed the caching strategy that cut latency 40% and read load 35%.',
      'Built the idempotent consumer pattern guaranteeing zero message loss.',
    ],
    challenges: [
      'Centralizing auth and rate limiting without turning the gateway into a bottleneck.',
      'Guaranteeing idempotency so retried or duplicated events never double-apply.',
      'Choosing cache TTLs and invalidation that maximise hit rate without serving stale data.',
    ],
    tradeoffs: [
      'Manual offset management is more code than auto-commit but is the only way to guarantee an event is fully processed before its offset advances.',
      'Aggressive caching trades a small staleness window for a large drop in database load — tuned per data domain.',
    ],
    impact: [
      {
        value: '2',
        suffix: 'M+',
        label: 'Daily requests',
        description: 'Handled by the gateway.',
      },
      {
        value: '40',
        suffix: '%',
        label: 'Lower latency',
        description: 'From Redis caching and TTL tuning.',
      },
      {
        value: '500',
        suffix: 'K+',
        label: 'Events / hour',
        description: 'With zero message loss.',
      },
      {
        value: '85',
        suffix: '%',
        label: 'Test coverage',
        description: 'JUnit 5 + Mockito; defects down 60%.',
      },
    ],
    lessons:
      'A gateway and an event pipeline are where a platform’s guarantees are made or broken. Idempotency and manual offsets are unglamorous, but they’re the difference between “probably delivered” and “provably delivered”.',
    stack: [
      'Java',
      'Spring Cloud Gateway',
      'Kafka',
      'Redis',
      'PostgreSQL',
      'JWT',
      'JUnit 5',
      'Mockito',
    ],
  },
]);

/** Skills grouped for the skills grid. Order = importance for the target role. */
export const skillGroups: SkillGroup[] = z.array(skillGroupSchema).parse([
  {
    category: 'Languages',
    skills: ['Java 17+', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frameworks',
    skills: [
      'Spring Boot 3',
      'Spring MVC',
      'Spring WebFlux',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'Spring Cloud Gateway',
    ],
  },
  {
    category: 'Architecture & Design',
    skills: [
      'Microservices',
      'Distributed Systems',
      'Event-Driven Architecture',
      'System Design',
      'Design Patterns',
      'High Availability',
    ],
  },
  {
    category: 'API & Security',
    skills: [
      'REST APIs',
      'OAuth2',
      'JWT',
      'SAML 2.0 SSO',
      'Keycloak',
      'Data Encryption',
    ],
  },
  {
    category: 'Data & Messaging',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Apache Kafka', 'Redis'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Google Cloud (GCP)', 'Docker', 'CI/CD', 'Maven', 'Git'],
  },
  {
    category: 'Performance',
    skills: [
      'JVM Tuning',
      'k6 Load Testing',
      'Application Profiling',
      'Bottleneck Analysis',
      'Connection Pooling',
    ],
  },
  {
    category: 'Testing',
    skills: ['TDD', 'JUnit 5', 'Mockito', 'Cucumber', 'Selenium', 'Integration Testing'],
  },
]);

/** Education. */
export const education: Education[] = z.array(educationSchema).parse([
  {
    institution: 'University of Lucknow, Faculty of Engineering',
    degree: 'B.Tech, Computer Science Engineering',
    detail: 'CGPA 9.0 / 10',
    year: '2022',
  },
]);

/**
 * Certifications — structured and ready to fill. Add entries as you earn them;
 * the section renders an elegant empty state until then.
 */
export const certifications: Certification[] = z
  .array(certificationSchema)
  .parse([]);

/**
 * Testimonials — structured and ready to fill. Drop real quotes in here and the
 * section appears automatically.
 */
export const testimonials: Testimonial[] = z.array(testimonialSchema).parse([]);

/**
 * Blog posts — structured and ready to fill. Wire these to MDX later; for now
 * the index renders a premium empty state when the list is empty.
 */
export const posts: Post[] = z.array(postSchema).parse([]);

/** Convenience lookups used by dynamic routes. */
export const featuredProjects = projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
