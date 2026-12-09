import { JournalEntry } from '../../domain/portfolio';
import { ArticleBody } from '../shared/ArticleBody';
import { BranchBrowser } from '../shared/BranchBrowser';

interface JournalSectionProps {
  entries: JournalEntry[];
  activeSlug: string | undefined;
}

export function JournalSection({ entries, activeSlug }: JournalSectionProps) {
  const browserEntries = entries.map(({ slug, date, topic, title, summary, chapters, tags, readingMinutes }) => ({
    slug,
    code: date,
    label: title,
    note: topic,
    readouts: [
      { label: 'Classification', value: topic },
      { label: 'Lecture', value: `${readingMinutes} min` },
      { label: 'Mots-clés', value: tags.join(' · ') },
    ],
    detail: <ArticleBody caption={`Entrée · ${date}`} title={title} lede={summary} chapters={chapters} tags={tags} />,
  }));

  return (
    <BranchBrowser
      id="journal-de-bord"
      title="Journal de bord"
      entries={browserEntries}
      activeSlug={activeSlug}
      layout="journal"
    />
  );
}
