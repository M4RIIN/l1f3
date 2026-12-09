import { Project } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { ArticleBody } from '../shared/ArticleBody';
import { ProjectLogo } from '../shared/ProjectLogo';

interface ProjectsSectionProps {
  projects: Project[];
  activeSlug: string | undefined;
}

export function ProjectsSection({ projects, activeSlug }: ProjectsSectionProps) {
  const entries = projects.map(({ slug, code, year, title, summary, chapters, stack }) => ({
    slug,
    code,
    label: title,
    note: year,
    readouts: [
      { label: 'Code', value: code },
      { label: 'Année', value: year },
      { label: 'Technologies', value: stack.join(' · ') },
    ],
    visual: <ProjectLogo slug={slug} />,
    detail: <ArticleBody caption={`Projet ${code}`} title={title} lede={summary} chapters={chapters} tags={stack} />,
  }));

  return <BranchBrowser id="projets" title="Projets" entries={entries} activeSlug={activeSlug} />;
}
