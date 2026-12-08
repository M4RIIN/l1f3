import { BlogPost } from '../../domain/portfolio';
import { BranchBrowser } from '../shared/BranchBrowser';
import { DetailBody } from '../shared/DetailBody';

interface BlogSectionProps {
  posts: BlogPost[];
  activeSlug: string | undefined;
}

export function BlogSection({ posts, activeSlug }: BlogSectionProps) {
  const entries = posts.map(({ slug, date, topic, title, summary, insights, tags, readingMinutes }) => ({
    slug,
    code: date,
    label: title,
    note: topic,
    readouts: [
      { label: 'Date', value: date },
      { label: 'Thème', value: topic },
      { label: 'Lecture', value: `${readingMinutes} min` },
      { label: 'Mots-clés', value: tags.join(' · ') },
    ],
    detail: <DetailBody caption={`Article · ${topic}`} title={title} lede={summary} insights={insights} />,
  }));

  return <BranchBrowser id="blog" title="Blog" entries={entries} activeSlug={activeSlug} />;
}
