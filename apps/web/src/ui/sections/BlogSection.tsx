import { BlogPost } from '../../domain/portfolio';
import { BranchList } from '../shared/BranchList';
import { DetailSheet } from '../shared/DetailSheet';
import { Section } from '../shared/Section';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface BlogSectionProps {
  posts: BlogPost[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '03';

export function BlogSection({ posts, subSlug }: BlogSectionProps) {
  const index = findBranchIndex(posts, subSlug);

  if (index < 0) {
    const items = posts.map(({ slug, date, title, topic }) => ({ slug, meta: date, label: title, note: topic }));
    return (
      <Section id="blog" number={SECTION_NUMBER} title="Blog">
        <BranchList target="blog" label="Articles" items={items} />
      </Section>
    );
  }

  const { date, topic, title, summary, readingMinutes } = posts[index];
  return (
    <Section id="blog" number={branchNumber(SECTION_NUMBER, index)} title="Blog">
      <DetailSheet leftStrip={date} rightStrip={topic} title={title}>
        <p className="detail__text">{summary}</p>
        <p className="meta">Lecture · {readingMinutes} min</p>
      </DetailSheet>
    </Section>
  );
}
