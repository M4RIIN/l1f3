import { SkillGroup } from '../../domain/portfolio';
import { BranchHub } from '../shared/BranchHub';
import { Dossier } from '../shared/Dossier';
import { Preview } from '../shared/Preview';
import { Section } from '../shared/Section';
import { Siblings } from '../shared/Siblings';
import { SkillRows } from '../shared/SkillRows';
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
      preview: (
        <Preview title={label}>
          <SkillRows skills={skills} />
        </Preview>
      ),
    }));
    return (
      <Section id="competences" number={SECTION_NUMBER} title="Compétences" path={['competences']} command="ls familles/">
        <BranchHub target="competences" label="Familles de compétences" items={items} />
      </Section>
    );
  }

  const { slug, label, skills } = skillGroups[index];
  return (
    <Section
      id="competences"
      number={branchNumber(SECTION_NUMBER, index)}
      title="Compétences"
      path={['competences', slug]}
      command={`cat ${slug}.txt`}
    >
      <Dossier leftStrip="Famille" rightStrip={`${skills.length} compétences`} title={label}>
        <SkillRows skills={skills} withNotes />
      </Dossier>
      <Siblings
        target="competences"
        items={skillGroups.map(({ slug: groupSlug, skills: groupSkills }) => ({
          slug: groupSlug,
          meta: `${groupSkills.length} compétences`,
        }))}
        currentSlug={slug}
      />
    </Section>
  );
}
