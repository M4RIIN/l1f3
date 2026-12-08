import { Project } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { DetailBody } from '../shared/DetailBody';

interface ProjectsSectionProps {
  projects: Project[];
  activeSlug: string | undefined;
}

export function ProjectsSection({ projects, activeSlug }: ProjectsSectionProps) {
  const entries = projects.map(({ slug, code, year, title, summary, insights, stack }) => ({
    slug,
    code,
    label: title,
    note: year,
    readouts: [
      { label: 'Code', value: code },
      { label: 'Année', value: year },
      { label: 'Technologies', value: stack.join(' · ') },
    ],
    detail: <DetailBody caption={`Projet ${code}`} title={title} lede={summary} insights={insights} tags={stack} />,
  }));

  return <BranchBrowser id="projets" title="Projets" entries={entries} activeSlug={activeSlug} />;
}
