import { Chapter } from '../../domain/portfolio';

interface ArticleBodyProps {
  caption: string;
  title: string;
  lede: string;
  chapters: Chapter[];
  tags: string[];
}

export function ArticleBody({ caption, title, lede, chapters, tags }: ArticleBodyProps) {
  return (
    <>
      <p className="hud-panel__caption">{caption}</p>
      <div className="article" tabIndex={0} role="region" aria-label={title}>
        <h3 className="article__title">{title}</h3>
        <p className="article__lede">{lede}</p>
        {chapters.map(({ heading, paragraphs }) => (
          <section key={heading} className="article__chapter">
            <h4>{heading}</h4>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
      <ul className="tags" aria-label="Mots-clés">
        {tags.map((tag) => (
          <li key={tag}>[{tag}]</li>
        ))}
      </ul>
    </>
  );
}
