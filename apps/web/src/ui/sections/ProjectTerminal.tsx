import { useState } from 'react';
import { Project } from '../../domain/portfolio';
import { CrtScreen } from '../shared/CrtScreen';

interface ProjectTerminalProps {
  projects: Project[];
}

export function ProjectTerminal({ projects }: ProjectTerminalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = projects[selectedIndex];

  return (
    <CrtScreen title="* Journal des réalisations *" indicator={`${projects.length} ENTRÉES`}>
      <div className="terminal">
        <ul className="terminal__list" aria-label="Réalisations">
          {projects.map(({ code, title, year }, index) => (
            <li key={code}>
              <button
                type="button"
                className="terminal__entry"
                aria-pressed={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="terminal__code">{code}</span>
                <span className="terminal__name">{title}</span>
                <span className="terminal__year">{year}</span>
              </button>
            </li>
          ))}
        </ul>
        <article className="terminal__detail" aria-live="polite">
          <p className="terminal__code">
            {selected.code} · {selected.year}
          </p>
          <h3>{selected.title}</h3>
          <p>{selected.summary}</p>
          <ul className="tags" aria-label="Technologies">
            {selected.stack.map((technology) => (
              <li key={technology}>[{technology}]</li>
            ))}
          </ul>
        </article>
      </div>
      <p className="terminal__prompt">&gt; Sélectionnez une entrée_</p>
    </CrtScreen>
  );
}
