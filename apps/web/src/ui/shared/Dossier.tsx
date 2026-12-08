import { ReactNode } from 'react';
import { Insight } from '../../domain/portfolio';

interface DossierProps {
  leftStrip: string;
  rightStrip: string;
  title: string;
  lede?: string;
  insights?: Insight[];
  tags?: string[];
  children?: ReactNode;
}

export function Dossier({ leftStrip, rightStrip, title, lede, insights = [], tags = [], children }: DossierProps) {
  return (
    <article className="dossier">
      <p className="dossier__strip">
        <span>{leftStrip}</span>
        <span>{rightStrip}</span>
      </p>
      <h3>{title}</h3>
      {lede && <p className="dossier__lede">{lede}</p>}
      {insights.length > 0 && (
        <div className="dossier__columns">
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
    </article>
  );
}
