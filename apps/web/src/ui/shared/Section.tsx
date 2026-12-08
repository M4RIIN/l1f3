import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  number: string;
  title: string;
  path: string[];
  command: string;
  children: ReactNode;
}

export function Section({ id, number, title, path, command, children }: SectionProps) {
  const headingId = `${id}-titre`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <p className="section__prompt" aria-hidden="true">
        <span className="section__user">l1f3@archive</span>:<span className="section__path">~/{path.join('/')}</span>${' '}
        {command}
        <span className="caret" />
      </p>
      <header className="section__head">
        <span className="section__numeral" aria-hidden="true">
          {number}
        </span>
        <h2 id={headingId}>{title}</h2>
      </header>
      <div className="section__body">{children}</div>
    </section>
  );
}
