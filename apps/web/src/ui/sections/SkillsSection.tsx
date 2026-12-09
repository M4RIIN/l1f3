import { SkillGroup } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { SkillTree } from '../shared/SkillTree';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  activeSlug: string | undefined;
}

const SECTION_ID = 'competences';

export function SkillsSection({ skillGroups, activeSlug }: SkillsSectionProps) {
  const entries = skillGroups.map(({ slug, label, skills }) => ({
    slug,
    code: `${skills.length} compétences`,
    label,
    detail: <SkillTree key={slug} groups={skillGroups} activeSlug={slug} sectionId={SECTION_ID} />,
  }));

  return <BranchBrowser id={SECTION_ID} title="Compétences" entries={entries} activeSlug={activeSlug} withVisual={false} />;
}
