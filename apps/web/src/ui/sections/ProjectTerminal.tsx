import { KeyboardEvent, useRef, useState } from 'react';
import { Project } from '../../domain/portfolio';
import { CrtScreen } from '../shared/CrtScreen';

interface ProjectTerminalProps {
  projects: Project[];
}

const STEP_BY_KEY: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

export function ProjectTerminal({ projects }: ProjectTerminalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const entries = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = projects[selectedIndex];

  const moveSelection = (event: KeyboardEvent<HTMLUListElement>) => {
    const step = STEP_BY_KEY[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (selectedIndex + step + projects.length) % projects.length;
    setSelectedIndex(next);
    entries.current[next]?.focus();
  };

  return (
    <CrtScreen title="* Journal des réalisations *" indicator={`${projects.length} ENTRÉES`}>
      <div className="terminal">
        <div className="terminal__index">
          <p className="terminal__head" aria-hidden="true">
            <span>Code</span>
            <span>Intitulé</span>
            <span>An</span>
          </p>
          <ul className="terminal__list" aria-label="Réalisations" onKeyDown={moveSelection}>
            {projects.map(({ code, title, year }, index) => (
              <li key={code}>
                <button
                  type="button"
                  ref={(element) => {
                    entries.current[index] = element;
                  }}
                  className="terminal__entry"
                  tabIndex={index === selectedIndex ? 0 : -1}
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
        </div>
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
      <p className="terminal__prompt">&gt; Flèches haut et bas pour naviguer_</p>
    </CrtScreen>
  );
}
