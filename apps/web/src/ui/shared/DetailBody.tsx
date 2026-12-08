import { ReactNode } from 'react';
import { Insight } from '../../domain/portfolio';

interface DetailBodyProps {
  caption: string;
  title: string;
  lede?: string;
  insights?: Insight[];
  tags?: string[];
  children?: ReactNode;
}

export function DetailBody({ caption, title, lede, insights = [], tags = [], children }: DetailBodyProps) {
  return (
    <>
      <p className="hud-panel__caption">{caption}</p>
      <h3 className="detail-title">{title}</h3>
      {lede && <p className="detail-lede">{lede}</p>}
      {insights.length > 0 && (
        <div className="insights">
          {insights.map(({ heading, text }) => (
            <section key={heading} className="insight">
              <h4>{heading}</h4>
              <p>{text}</p>
            </section>
          ))}
        </div>
      )}
      {children}
      {tags.length > 0 && (
        <ul className="tags" aria-label="Mots-clés">
          {tags.map((tag) => (
            <li key={tag}>[{tag}]</li>
          ))}
        </ul>
      )}
    </>
  );
}
