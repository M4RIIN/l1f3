import { Project } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="realisations" number="03" title="Réalisations">
      <ol className="entry-list">
        {projects.map(({ code, year, title, summary, stack }) => (
          <li key={code} className="entry entry--project">
            <p className="meta entry__meta">
              {code}
              <br />
              {year}
            </p>
            <div className="entry__body">
              <h3>{title}</h3>
              <p>{summary}</p>
              <ul className="badges" aria-label="Technologies">
                {stack.map((technology) => (
                  <li key={technology} className="badge">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
