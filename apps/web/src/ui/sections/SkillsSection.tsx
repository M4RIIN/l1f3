import { SkillGroup } from '../../domain/portfolio';
import { Section } from '../shared/Section';
import { SkillMeter } from '../shared/SkillMeter';
import { WireStack } from '../shared/WireStack';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <Section id="competences" number="05" title="Compétences">
      <div className="skills">
        <div className="skills__plate">
          <WireStack />
        </div>
        <div className="skills__groups">
          {skillGroups.map(({ label, skills }) => (
            <div key={label} className="skill-group">
              <h3>{label}</h3>
              <ul>
                {skills.map(({ name, level }) => (
                  <li key={name}>
                    <span>{name}</span>
                    <SkillMeter level={level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
