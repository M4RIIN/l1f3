import { Project } from '../../domain/portfolio';
import { Section } from '../shared/Section';
import { ProjectTerminal } from './ProjectTerminal';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="projets" number="04" title="Projets">
      <ProjectTerminal projects={projects} />
    </Section>
  );
}
