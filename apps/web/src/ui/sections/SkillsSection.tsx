import { SkillGroup } from '../../domain/portfolio';
import { Section } from '../shared/Section';
import { WireGlobe } from '../shared/WireGlobe';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <Section id="competences" number="04" title="Compétences">
      <div className="skills">
        <div className="skills__plate">
          <WireGlobe />
        </div>
        <div className="skills__groups">
          {skillGroups.map(({ label, items }) => (
            <div key={label} className="skill-group">
              <h3>{label}</h3>
              <ol>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
