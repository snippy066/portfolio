import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Tag } from '@/components/ui/Tag';
import { skillGroups } from '@/content/data';

/**
 * Skills, grouped by concern rather than dumped as one long list, so a reviewer
 * can scan for exactly the competency they care about (e.g. "Data & Messaging").
 */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The toolkit"
      description="Grouped by what they're for — languages and frameworks, the systems concerns, and the discipline around shipping them safely."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal key={group.category} delay={(index % 4) * 0.05}>
            <SpotlightCard className="h-full p-5 md:p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
