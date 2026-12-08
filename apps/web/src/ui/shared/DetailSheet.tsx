import { ReactNode } from 'react';

interface DetailSheetProps {
  leftStrip: string;
  rightStrip: string;
  title: string;
  children: ReactNode;
}

export function DetailSheet({ leftStrip, rightStrip, title, children }: DetailSheetProps) {
  return (
    <article className="detail">
      <p className="detail__strip">
        <span>{leftStrip}</span>
        <span>{rightStrip}</span>
      </p>
      <div className="detail__body">
        <h3>{title}</h3>
        {children}
      </div>
    </article>
  );
}
