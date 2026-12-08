import { ReactNode } from 'react';
import { Spark } from './Spark';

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
          <p className="meta meta--signal section__number">
            <Spark />
            {number}
          </p>
          <h2 id={headingId}>{title}</h2>
        </header>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
