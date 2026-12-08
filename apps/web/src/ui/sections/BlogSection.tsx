import { BlogPost } from '../../domain/portfolio';
import { BranchHub } from '../shared/BranchHub';
import { Dossier } from '../shared/Dossier';
import { Preview } from '../shared/Preview';
import { Section } from '../shared/Section';
import { Siblings } from '../shared/Siblings';
import { branchNumber, findBranchIndex } from '../shared/branches';

interface BlogSectionProps {
  posts: BlogPost[];
  subSlug: string | undefined;
}

const SECTION_NUMBER = '03';

export function BlogSection({ posts, subSlug }: BlogSectionProps) {
  const index = findBranchIndex(posts, subSlug);

  if (index < 0) {
    const items = posts.map(({ slug, date, title, topic, summary, tags, readingMinutes }) => ({
      slug,
      meta: date,
      label: title,
      note: topic,
      preview: (
        <Preview title={title} text={summary} tags={tags}>
          <p className="meta">Lecture · {readingMinutes} min</p>
        </Preview>
      ),
    }));
    return (
      <Section id="blog" number={SECTION_NUMBER} title="Blog" path={['blog']} command="ls -t articles/">
        <BranchHub target="blog" label="Articles" items={items} />
      </Section>
    );
  }

  const { slug, date, topic, title, summary, insights, tags, readingMinutes } = posts[index];
  return (
    <Section
      id="blog"
      number={branchNumber(SECTION_NUMBER, index)}
      title="Blog"
      path={['blog', slug]}
      command={`cat ${slug}.md`}
    >
      <Dossier leftStrip={date} rightStrip={`${topic} · ${readingMinutes} min`} title={title} lede={summary} insights={insights} tags={tags} />
      <Siblings target="blog" items={posts.map(({ slug, date }) => ({ slug, meta: date }))} currentSlug={slug} />
    </Section>
  );
}
