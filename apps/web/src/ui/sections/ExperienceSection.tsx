import { Experience } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <Section id="parcours" number="02" title="Parcours">
      <table className="ledger">
        <thead>
          <tr>
            <th scope="col">Période</th>
            <th scope="col">Organisme</th>
            <th scope="col">Fonction</th>
            <th scope="col">Observations</th>
          </tr>
        </thead>
        <tbody>
          {experiences.map(({ period, organisation, title, summary }) => (
            <tr key={period}>
              <td data-label="Période">{period}</td>
              <td data-label="Organisme">{organisation}</td>
              <th scope="row" data-label="Fonction">
                {title}
              </th>
              <td data-label="Observations">{summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
