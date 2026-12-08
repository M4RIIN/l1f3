import { Experience } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { DetailBody } from '../shared/DetailBody';

interface AboutSectionProps {
  experiences: Experience[];
  activeSlug: string | undefined;
}

export function AboutSection({ experiences, activeSlug }: AboutSectionProps) {
  const entries = experiences.map(({ slug, period, organisation, title, summary, insights, stack }) => ({
    slug,
    code: period,
    label: organisation,
    note: title,
    readouts: [
      { label: 'Période', value: period },
      { label: 'Organisme', value: organisation },
      { label: 'Fonction', value: title },
      { label: 'Environnement', value: stack.join(' · ') },
    ],
    detail: <DetailBody caption="Dossier parcours" title={title} lede={summary} insights={insights} />,
  }));

  return <BranchBrowser id="a-propos" title="À propos" entries={entries} activeSlug={activeSlug} />;
}
