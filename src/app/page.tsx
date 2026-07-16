import { Hero } from '@/components/sections/Hero';
import { Metrics } from '@/components/sections/Metrics';
import { TechMarquee } from '@/components/sections/TechMarquee';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Certifications } from '@/components/sections/Certifications';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';

/**
 * Home is a single narrative scroll. Order is deliberate: hook (hero) → proof
 * (metrics) → context (about) → depth (experience, projects) → breadth (skills)
 * → social proof (certs, testimonials) → conversion (contact).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Metrics />
      <TechMarquee />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Testimonials />
      <Contact />
    </>
  );
}
