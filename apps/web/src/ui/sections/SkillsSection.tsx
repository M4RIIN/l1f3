import { SkillGroup } from '../../domain/portfolio';
import { BranchList } from '../shared/BranchList';
import { DetailSheet } from '../shared/DetailSheet';
import { Section } from '../shared/Section';
import { SkillMeter } from '../shared/SkillMeter';
import { WireStack } from '../shared/WireStack';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '05';

export function SkillsSection({ skillGroups, subSlug }: SkillsSectionProps) {
  const index = findBranchIndex(skillGroups, subSlug);

  if (index < 0) {
    const items = skillGroups.map(({ slug, label, skills }) => ({
      slug,
      meta: `${skills.length} compétences`,
      label,
    }));
    return (
      <Section id="competences" number={SECTION_NUMBER} title="Compétences">
        <div className="skills">
          <div className="skills__plate">
            <WireStack />
          </div>
          <BranchList target="competences" label="Familles de compétences" items={items} />
        </div>
      </Section>
    );
  }

  const { label, skills } = skillGroups[index];
  return (
    <Section id="competences" number={branchNumber(SECTION_NUMBER, index)} title="Compétences">
      <DetailSheet leftStrip={label} rightStrip={`${skills.length} compétences`} title={label}>
        <ul className="skill-rows">
          {skills.map(({ name, level }) => (
            <li key={name}>
              <span>{name}</span>
              <SkillMeter level={level} />
            </li>
          ))}
        </ul>
      </DetailSheet>
    </Section>
  );
}
