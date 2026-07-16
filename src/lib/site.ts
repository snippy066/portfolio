/**
 * Global site configuration. One place for identity, URLs and SEO defaults so
 * metadata, structured data, sitemap and the footer never drift apart.
 */
export const siteConfig = {
  name: 'Priyanka Thakur',
  title: 'Priyanka Thakur — Senior Java Backend Engineer',
  role: 'Senior Java Backend Engineer',
  shortBio:
    'Senior backend engineer building scalable microservices and distributed systems with Java, Spring Boot, Kafka and Redis.',
  description:
    'Priyanka Thakur is a Senior Java Backend Engineer with 4+ years building production-grade microservices and distributed systems across MedTech, AI and Telecom — Java, Spring Boot, Kafka, Redis, and cloud-native architecture.',
  // Update this to your production domain before deploying.
  url: 'https://priyankathakur.dev',
  locale: 'en_US',
  location: 'Gurgaon, India',
  email: 'priyankathakur221206@gmail.com',
  phone: '+91 7985383028',
  monogram: 'PT',
  links: {
    github: 'https://github.com/snippy066',
    linkedin: 'https://www.linkedin.com/in/priyankathk',
    email: 'mailto:priyankathakur221206@gmail.com',
    resume: '/resume',
    resumePdf: '/priyanka-thakur-resume.pdf',
  },
  keywords: [
    'Priyanka Thakur',
    'Senior Java Backend Engineer',
    'Java Developer',
    'Spring Boot',
    'Microservices',
    'Distributed Systems',
    'Apache Kafka',
    'Redis',
    'Spring Cloud Gateway',
    'Backend Engineer India',
    'System Design',
    'Event-Driven Architecture',
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** In-page anchor navigation, reused by the navbar, mobile nav and footer. */
export const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
] as const;
