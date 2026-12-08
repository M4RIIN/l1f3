import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, number, title, children }: SectionProps) {
  const headingId = `${id}-titre`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="wrap">
        <header className="section__head">
          <span className="section__numeral" aria-hidden="true">
            {number}
          </span>
          <div className="section__title">
            <p className="meta meta--signal">Fiche n° {number} / Dossier 001</p>
            <h2 id={headingId}>{title}</h2>
          </div>
          <span className="section__hatch" aria-hidden="true" />
        </header>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
