import { SkillGroup } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { DetailBody } from '../shared/DetailBody';
import { SkillRows } from '../shared/SkillRows';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  activeSlug: string | undefined;
}

export function SkillsSection({ skillGroups, activeSlug }: SkillsSectionProps) {
  const entries = skillGroups.map(({ slug, label, skills }) => ({
    slug,
    code: `${skills.length} compétences`,
    label,
    detail: (
      <DetailBody caption={`Famille · ${skills.length} compétences`} title={label}>
        <SkillRows skills={skills} withNotes />
      </DetailBody>
    ),
  }));

  return <BranchBrowser id="competences" title="Compétences" entries={entries} activeSlug={activeSlug} withVisual={false} />;
}
