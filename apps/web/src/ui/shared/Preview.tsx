import { ReactNode } from 'react';

interface PreviewProps {
  title: string;
  text?: string;
  tags?: string[];
  children?: ReactNode;
}

export function Preview({ title, text, tags = [], children }: PreviewProps) {
  return (
    <div className="preview">
      <p className="preview__label meta">Aperçu</p>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
      {tags.length > 0 && (
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag}>[{tag}]</li>
          ))}
        </ul>
      )}
      <p className="preview__open meta">↵ Entrée pour ouvrir</p>
    </div>
  );
}
