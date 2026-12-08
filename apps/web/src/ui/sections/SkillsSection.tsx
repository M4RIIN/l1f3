import { SkillGroup } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <Section id="competences" number="04" title="Compétences">
      <div className="skill-grid">
        {skillGroups.map(({ label, items }) => (
          <div key={label} className="skill-group">
            <h3>{label}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
