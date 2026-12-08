import { Project } from '../../domain/portfolio';
import { Section } from '../shared/Section';
import { ProjectTerminal } from './ProjectTerminal';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="realisations" number="03" title="Réalisations">
      <ProjectTerminal projects={projects} />
    </Section>
  );
}
