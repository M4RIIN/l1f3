import { BlogPost } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface BlogSectionProps {
  posts: BlogPost[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <Section id="blog" number="03" title="Blog">
      <ul className="posts">
        {posts.map(({ date, topic, title, summary, readingMinutes }) => (
          <li key={title}>
            <article className="post">
              <p className="post__meta">
                <time>{date}</time>
                <span>{topic}</span>
              </p>
              <h3>{title}</h3>
              <p className="post__summary">{summary}</p>
              <p className="post__reading meta">Lecture · {readingMinutes} min</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
