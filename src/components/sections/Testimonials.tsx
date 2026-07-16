import { Quote } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Card } from '@/components/ui/Card';
import { testimonials } from '@/content/data';

/**
 * Testimonials. Like Certifications, renders nothing until populated — drop real
 * quotes into `testimonials` in data.ts and the section appears, fully styled.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What colleagues say"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.author} delay={(index % 3) * 0.05}>
            <Card className="flex h-full flex-col p-6">
              <Quote className="h-6 w-6 text-accent/60" aria-hidden />
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground-secondary">
                “{testimonial.quote}”
              </blockquote>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-foreground-muted">
                  {testimonial.title}
                </p>
              </footer>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
