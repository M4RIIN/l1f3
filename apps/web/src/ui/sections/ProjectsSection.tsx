import { Project } from '../../domain/portfolio';
import { BranchHub } from '../shared/BranchHub';
import { Dossier } from '../shared/Dossier';
import { Preview } from '../shared/Preview';
import { Section } from '../shared/Section';
import { Siblings } from '../shared/Siblings';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface ProjectsSectionProps {
  projects: Project[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '04';

export function ProjectsSection({ projects, subSlug }: ProjectsSectionProps) {
  const index = findBranchIndex(projects, subSlug);

  if (index < 0) {
    const items = projects.map(({ slug, code, title, year, summary, stack }) => ({
      slug,
      meta: code,
      label: title,
      note: year,
      preview: <Preview title={title} text={summary} tags={stack} />,
    }));
    return (
      <Section id="projets" number={SECTION_NUMBER} title="Projets" path={['projets']} command="ls -l projets/">
        <BranchHub target="projets" label="Projets" items={items} />
      </Section>
    );
  }

  const { slug, code, year, title, summary, insights, stack } = projects[index];
  return (
    <Section
      id="projets"
      number={branchNumber(SECTION_NUMBER, index)}
      title="Projets"
      path={['projets', slug]}
      command={`cat ${slug}.txt`}
    >
      <Dossier leftStrip={code} rightStrip={year} title={title} lede={summary} insights={insights} tags={stack} />
      <Siblings target="projets" items={projects.map(({ slug, year }) => ({ slug, meta: year }))} currentSlug={slug} />
    </Section>
  );
}
