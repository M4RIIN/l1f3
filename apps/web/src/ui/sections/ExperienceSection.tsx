import { Experience } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <Section id="parcours" number="02" title="Parcours">
      <ol className="entry-list">
        {experiences.map(({ period, organisation, title, summary }) => (
          <li key={period} className="entry">
            <p className="meta entry__meta">{period}</p>
            <div className="entry__body">
              <h3>{title}</h3>
              <p className="entry__org">{organisation}</p>
              <p>{summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
