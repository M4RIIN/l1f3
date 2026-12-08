import { Project } from '../../domain/portfolio';
import { BranchList } from '../shared/BranchList';
import { CrtScreen } from '../shared/CrtScreen';
import { Section } from '../shared/Section';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface ProjectsSectionProps {
  projects: Project[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '04';

export function ProjectsSection({ projects, subSlug }: ProjectsSectionProps) {
  const index = findBranchIndex(projects, subSlug);

  if (index < 0) {
    const items = projects.map(({ slug, code, title, year }) => ({ slug, meta: code, label: title, note: year }));
    return (
      <Section id="projets" number={SECTION_NUMBER} title="Projets">
        <CrtScreen title="* Journal des projets *" indicator={`${projects.length} ENTRÉES`}>
          <BranchList target="projets" label="Projets" items={items} />
        </CrtScreen>
      </Section>
    );
  }

  const { code, year, title, summary, stack } = projects[index];
  return (
    <Section id="projets" number={branchNumber(SECTION_NUMBER, index)} title="Projets">
      <CrtScreen title={`* ${code} *`} indicator={year}>
        <article className="project-detail">
          <h3>{title}</h3>
          <p>{summary}</p>
          <ul className="tags" aria-label="Technologies">
            {stack.map((technology) => (
              <li key={technology}>[{technology}]</li>
            ))}
          </ul>
        </article>
      </CrtScreen>
    </Section>
  );
}
