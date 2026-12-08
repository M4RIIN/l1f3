import { Experience } from '../../domain/portfolio';
import { BranchList } from '../shared/BranchList';
import { DetailSheet } from '../shared/DetailSheet';
import { Section } from '../shared/Section';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface AboutSectionProps {
  experiences: Experience[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '02';

export function AboutSection({ experiences, subSlug }: AboutSectionProps) {
  const index = findBranchIndex(experiences, subSlug);

  if (index < 0) {
    const items = experiences.map(({ slug, period, organisation, title }) => ({
      slug,
      meta: period,
      label: organisation,
      note: title,
    }));
    return (
      <Section id="a-propos" number={SECTION_NUMBER} title="À propos">
        <BranchList target="a-propos" label="Étapes du parcours" items={items} />
      </Section>
    );
  }

  const { period, organisation, title, summary } = experiences[index];
  return (
    <Section id="a-propos" number={branchNumber(SECTION_NUMBER, index)} title="À propos">
      <DetailSheet leftStrip={period} rightStrip={organisation} title={title}>
        <p className="detail__text">{summary}</p>
      </DetailSheet>
    </Section>
  );
}
