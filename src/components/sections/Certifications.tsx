import { ExternalLink } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Card } from '@/components/ui/Card';
import { certifications } from '@/content/data';

/**
 * Certifications. Renders nothing while the list is empty so the live site never
 * shows a hollow section — add entries to `certifications` in data.ts and this
 * section appears automatically, fully styled.
 */
export function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Credentials"
      description="Professional certifications and continued learning."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={`${cert.name}-${cert.year}`} delay={(index % 3) * 0.05}>
            <Card className="h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-medium text-foreground">{cert.name}</h3>
                  <p className="mt-1 text-sm text-foreground-secondary">
                    {cert.issuer}
                  </p>
                </div>
                <span className="font-mono text-xs text-foreground-muted">
                  {cert.year}
                </span>
              </div>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  View credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
