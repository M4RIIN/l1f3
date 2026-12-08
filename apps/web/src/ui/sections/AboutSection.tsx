import { Experience } from '../../domain/portfolio';
import { BranchHub } from '../shared/BranchHub';
import { Dossier } from '../shared/Dossier';
import { Preview } from '../shared/Preview';
import { Section } from '../shared/Section';
import { Siblings } from '../shared/Siblings';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface AboutSectionProps {
  biography: string[];
  experiences: Experience[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '02';

export function AboutSection({ biography, experiences, subSlug }: AboutSectionProps) {
  const index = findBranchIndex(experiences, subSlug);

  if (index < 0) {
    const items = experiences.map(({ slug, period, organisation, title, summary, stack }) => ({
      slug,
      meta: period,
      label: organisation,
      note: title,
      preview: <Preview title={title} text={summary} tags={stack} />,
    }));
    const lead = biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
    return (
      <Section id="a-propos" number={SECTION_NUMBER} title="À propos" path={['a-propos']} command="cat bio.txt && ls parcours/">
        <BranchHub target="a-propos" label="Étapes du parcours" items={items} lead={lead} />
      </Section>
    );
  }

  const { slug, period, organisation, title, summary, insights, stack } = experiences[index];
  return (
    <Section
      id="a-propos"
      number={branchNumber(SECTION_NUMBER, index)}
      title="À propos"
      path={['a-propos', slug]}
      command={`cat ${slug}.txt`}
    >
      <Dossier leftStrip={period} rightStrip={organisation} title={title} lede={summary} insights={insights} tags={stack} />
      <Siblings target="a-propos" items={experiences.map(({ slug, period }) => ({ slug, meta: period }))} currentSlug={slug} />
    </Section>
  );
}
